// middleware/errorHandler.js

// ==================== GESTIONNAIRE D'ERREURS GLOBAL ====================
exports.errorHandler = (err, req, res, next) => {
  console.error('❌ Erreur:', err.stack);

  // Erreur MongoDB (duplicate key)
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Cette valeur existe déjà',
      field: Object.keys(err.keyPattern)[0]
    });
  }

  // Erreur de validation MongoDB
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({
      success: false,
      message: 'Erreur de validation',
      errors
    });
  }

  // Erreur JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Token invalide'
    });
  }

  // Erreur par défaut
  res.status(500).json({
    success: false,
    message: 'Erreur interne du serveur',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};

// ==================== ROUTE NON TROUVÉE ====================
exports.notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} non trouvée`
  });
};

// ==================== GESTION DES ERREURS ASYNCHRONES ====================
exports.asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};