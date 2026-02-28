// middleware/rateLimiter.js
const rateLimit = require('express-rate-limit');

// ==================== LIMITEUR GÉNÉRAL ====================
exports.generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requêtes par IP
  message: {
    success: false,
    message: 'Trop de requêtes, veuillez réessayer plus tard'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// ==================== LIMITEUR POUR LES CRUD ====================
exports.crudLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30, // 30 requêtes par minute
  message: {
    success: false,
    message: 'Trop de modifications, veuillez ralentir'
  }
});

// ==================== LIMITEUR POUR L'AUTH ====================
exports.authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 tentatives
  message: {
    success: false,
    message: 'Trop de tentatives, compte bloqué 15 minutes'
  }
});