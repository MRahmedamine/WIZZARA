const express = require('express');
const router = express.Router();
const CadreExterne = require('../models/CadreExterne');

// @route   GET /api/externes
// @desc    Récupérer tous les cadres externes
router.get('/', async (req, res) => {
  try {
    const externes = await CadreExterne.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: externes.length,
      data: externes
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   GET /api/externes/:id
// @desc    Récupérer un cadre externe par ID
router.get('/:id', async (req, res) => {
  try {
    const externe = await CadreExterne.findById(req.params.id);
    
    if (!externe) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cadre externe non trouvé' 
      });
    }
    
    res.json({
      success: true,
      data: externe
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   POST /api/externes
// @desc    Ajouter un cadre externe
router.post('/', async (req, res) => {
  try {
    const externe = new CadreExterne(req.body);
    const newExterne = await externe.save();
    
    res.status(201).json({
      success: true,
      message: 'Cadre externe ajouté avec succès',
      data: newExterne
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   PUT /api/externes/:id
// @desc    Modifier un cadre externe
router.put('/:id', async (req, res) => {
  try {
    const externe = await CadreExterne.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!externe) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cadre externe non trouvé' 
      });
    }
    
    res.json({
      success: true,
      message: 'Cadre externe modifié avec succès',
      data: externe
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   DELETE /api/externes/:id
// @desc    Supprimer un cadre externe
router.delete('/:id', async (req, res) => {
  try {
    const externe = await CadreExterne.findByIdAndDelete(req.params.id);
    
    if (!externe) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cadre externe non trouvé' 
      });
    }
    
    res.json({
      success: true,
      message: 'Cadre externe supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   GET /api/externes/organisme/:organisme
// @desc    Filtrer par organisme d'origine
router.get('/organisme/:organisme', async (req, res) => {
  try {
    const externes = await CadreExterne.find({ 
      organismeOrigine: req.params.organisme 
    });
    
    res.json({
      success: true,
      count: externes.length,
      data: externes
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

module.exports = router;