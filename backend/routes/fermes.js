const express = require('express');
const router = express.Router();
const EtablissementFerme = require('../models/EtablissementFerme');

// @route   GET /api/fermes
// @desc    Récupérer tous les établissements fermés
router.get('/', async (req, res) => {
  try {
    const fermes = await EtablissementFerme.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: fermes.length,
      data: fermes
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   GET /api/fermes/:id
// @desc    Récupérer un établissement fermé par ID
router.get('/:id', async (req, res) => {
  try {
    const ferme = await EtablissementFerme.findById(req.params.id);
    
    if (!ferme) {
      return res.status(404).json({ 
        success: false, 
        message: 'Établissement non trouvé' 
      });
    }
    
    res.json({
      success: true,
      data: ferme
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   POST /api/fermes
// @desc    Ajouter un établissement fermé
router.post('/', async (req, res) => {
  try {
    const ferme = new EtablissementFerme(req.body);
    const newFerme = await ferme.save();
    
    res.status(201).json({
      success: true,
      message: 'Établissement fermé ajouté avec succès',
      data: newFerme
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   PUT /api/fermes/:id
// @desc    Modifier un établissement fermé
router.put('/:id', async (req, res) => {
  try {
    const ferme = await EtablissementFerme.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!ferme) {
      return res.status(404).json({ 
        success: false, 
        message: 'Établissement non trouvé' 
      });
    }
    
    res.json({
      success: true,
      message: 'Établissement modifié avec succès',
      data: ferme
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   DELETE /api/fermes/:id
// @desc    Supprimer un établissement fermé
router.delete('/:id', async (req, res) => {
  try {
    const ferme = await EtablissementFerme.findByIdAndDelete(req.params.id);
    
    if (!ferme) {
      return res.status(404).json({ 
        success: false, 
        message: 'Établissement non trouvé' 
      });
    }
    
    res.json({
      success: true,
      message: 'Établissement supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   GET /api/fermes/raison/:raison
// @desc    Filtrer par raison de fermeture
router.get('/raison/:raison', async (req, res) => {
  try {
    const fermes = await EtablissementFerme.find({ 
      raisonFermeture: req.params.raison 
    });
    
    res.json({
      success: true,
      count: fermes.length,
      data: fermes
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   GET /api/fermes/stats/raisons
// @desc    Statistiques des raisons de fermeture
router.get('/stats/raisons', async (req, res) => {
  try {
    const stats = await EtablissementFerme.aggregate([
      { $group: { 
        _id: '$raisonFermeture', 
        count: { $sum: 1 } 
      }}
    ]);
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

module.exports = router;