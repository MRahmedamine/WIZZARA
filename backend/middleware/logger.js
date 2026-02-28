// middleware/logger.js

// ==================== LOGGER SIMPLE ====================
exports.logger = (req, res, next) => {
  const start = Date.now();
  
  // Logger après la réponse
  res.on('finish', () => {
    const duration = Date.now() - start;
    const log = {
      timestamp: new Date().toISOString(),
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
      status: res.statusCode,
      duration: duration + 'ms',
      userAgent: req.get('User-Agent')
    };
    
    console.log(`📝 [${log.timestamp}] ${log.method} ${log.url} - ${log.status} (${log.duration})`);
  });
  
  next();
};

// ==================== LOGGER DÉTAILLÉ ====================
exports.detailedLogger = (req, res, next) => {
  const logData = {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.originalUrl,
    params: req.params,
    query: req.query,
    body: req.body,
    ip: req.ip,
    headers: {
      'user-agent': req.get('User-Agent'),
      'content-type': req.get('Content-Type')
    }
  };
  
  console.log('📋 Requête reçue:', JSON.stringify(logData, null, 2));
  next();
};

// ==================== LOGGER POUR LES ERREURS ====================
exports.errorLogger = (err, req, res, next) => {
  console.error('🔥 ERREUR:', {
    timestamp: new Date().toISOString(),
    error: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
    user: req.user?.id || 'non authentifié'
  });
  
  next(err);
};