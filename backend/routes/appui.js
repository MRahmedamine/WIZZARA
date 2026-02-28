const express = require('express');
const router = express.Router();
const PersonnelAppui = require('../models/PersonnelAppui');

// @route   GET /api/appui
// @desc    Récupérer tout le personnel d'appui
router.get('/', async (req, res) => {
  try {
    const appui = await PersonnelAppui.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: appui.length,
      data: appui
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   GET /api/appui/:id
// @desc    Récupérer un personnel d'appui par ID
router.get('/:id', async (req, res) => {
  try {
    const personnel = await PersonnelAppui.findById(req.params.id);
    
    if (!personnel) {
      return res.status(404).json({ 
        success: false, 
        message: 'Personnel non trouvé' 
      });
    }
    
    res.json({
      success: true,
      data: personnel
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   POST /api/appui
// @desc    Ajouter un personnel d'appui
router.post('/', async (req, res) => {
  try {
    const personnel = new PersonnelAppui(req.body);
    const newPersonnel = await personnel.save();
    
    res.status(201).json({
      success: true,
      message: 'Personnel d\'appui ajouté avec succès',
      data: newPersonnel
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   PUT /api/appui/:id
// @desc    Modifier un personnel d'appui
router.put('/:id', async (req, res) => {
  try {
    const personnel = await PersonnelAppui.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!personnel) {
      return res.status(404).json({ 
        success: false, 
        message: 'Personnel non trouvé' 
      });
    }
    
    res.json({
      success: true,
      message: 'Personnel modifié avec succès',
      data: personnel
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   DELETE /api/appui/:id
// @desc    Supprimer un personnel d'appui
router.delete('/:id', async (req, res) => {
  try {
    const personnel = await PersonnelAppui.findByIdAndDelete(req.params.id);
    
    if (!personnel) {
      return res.status(404).json({ 
        success: false, 
        message: 'Personnel non trouvé' 
      });
    }
    
    res.json({
      success: true,
      message: 'Personnel supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// @route   GET /api/appui/etablissement/:nom
// @desc    Filtrer par établissement
router.get('/etablissement/:nom', async (req, res) => {
  try {
    const personnel = await PersonnelAppui.find({ 
      nomEtablissement: req.params.nom 
    });
    
    res.json({
      success: true,
      count: personnel.length,
      data: personnel
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

module.exports = router;