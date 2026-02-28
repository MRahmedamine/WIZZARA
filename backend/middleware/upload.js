// middleware/upload.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ==================== CONFIGURATION STOCKAGE ====================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    
    // Créer le dossier s'il n'existe pas
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

// ==================== FILTRE POUR LES TYPES DE FICHIERS ====================
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|xls|xlsx/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Type de fichier non supporté. Formats acceptés: images, PDF, Excel, Word'));
  }
};

// ==================== MIDDLEWARE UPLOAD ====================
exports.upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB max
  },
  fileFilter: fileFilter
});

// ==================== UPLOAD SIMPLE (1 FICHIER) ====================
exports.uploadSingle = (fieldName) => {
  return (req, res, next) => {
    const uploader = exports.upload.single(fieldName);
    
    uploader(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({
          success: false,
          message: 'Erreur d\'upload: ' + err.message
        });
      } else if (err) {
        return res.status(400).json({
          success: false,
          message: err.message
        });
      }
      next();
    });
  };
};

// ==================== UPLOAD MULTIPLE ====================
exports.uploadMultiple = (fieldName, maxCount) => {
  return (req, res, next) => {
    const uploader = exports.upload.array(fieldName, maxCount || 5);
    
    uploader(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({
          success: false,
          message: 'Erreur d\'upload: ' + err.message
        });
      } else if (err) {
        return res.status(400).json({
          success: false,
          message: err.message
        });
      }
      next();
    });
  };
};