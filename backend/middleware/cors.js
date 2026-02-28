// middleware/cors.js
const cors = require('cors');

// ==================== CONFIGURATION CORS ====================
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:5000',
      'http://127.0.0.1:3000',
      'http://votre-domaine.com'
    ];
    
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Origine non autorisée par CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
};

exports.corsMiddleware = cors(corsOptions);

// ==================== CORS SIMPLE (POUR DÉVELOPPEMENT) ====================
exports.simpleCors = cors();