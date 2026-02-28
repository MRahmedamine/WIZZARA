const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Importer TOUS les middlewares
const { logger } = require('./middleware/logger');
const { simpleCors } = require('./middleware/cors');
const { generalLimiter } = require('./middleware/rateLimiter');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const authMiddleware = require('./middleware/auth');

dotenv.config();
connectDB();

const app = express();

// Middlewares globaux (TOUS ensemble)
app.use(simpleCors);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
app.use(generalLimiter);

// Routes
app.use('/api/employes', require('./routes/employes'));
app.use('/api/externes', require('./routes/externes'));
app.use('/api/appui', require('./routes/appui'));
app.use('/api/fermes', require('./routes/fermes'));
app.use('/api/references', require('./routes/references'));

// Route de test
app.get('/', (req, res) => {
  res.json({ message: '✅ API avec tous les middlewares' });
});

// Gestion des erreurs
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur sur http://localhost:${PORT}`);
});