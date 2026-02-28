// middleware/auth.js
const jwt = require('jsonwebtoken');

// ==================== VÉRIFIER LE TOKEN ====================
exports.verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Accès non autorisé. Token manquant.'
    });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Token invalide ou expiré'
    });
  }
};

// ==================== VÉRIFIER SI ADMIN ====================
exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({
      success: false,
      message: 'Accès interdit. Droits administrateur requis.'
    });
  }
};

// ==================== VÉRIFIER SI RESPONSABLE RH ====================
exports.isRH = (req, res, next) => {
  if (req.user && (req.user.role === 'rh' || req.user.role === 'admin')) {
    next();
  } else {
    res.status(403).json({
      success: false,
      message: 'Accès interdit. Droits RH requis.'
    });
  }
};