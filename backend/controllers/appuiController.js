const PersonnelAppui = require('../models/PersonnelAppui');

// ==================== GET ALL ====================
exports.getAllAppui = async (req, res) => {
  try {
    const appui = await PersonnelAppui.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: appui.length,
      data: appui
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de récupération',
      error: error.message
    });
  }
};

// ==================== GET ONE ====================
exports.getAppuiById = async (req, res) => {
  try {
    const personnel = await PersonnelAppui.findById(req.params.id);
    
    if (!personnel) {
      return res.status(404).json({
        success: false,
        message: 'Personnel non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      data: personnel
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de récupération',
      error: error.message
    });
  }
};

// ==================== CREATE ====================
exports.createAppui = async (req, res) => {
  try {
    const personnel = new PersonnelAppui(req.body);
    const savedPersonnel = await personnel.save();
    
    res.status(201).json({
      success: true,
      message: 'Personnel d\'appui ajouté',
      data: savedPersonnel
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur de création',
      error: error.message
    });
  }
};

// ==================== UPDATE ====================
exports.updateAppui = async (req, res) => {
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
    
    res.status(200).json({
      success: true,
      message: 'Personnel modifié',
      data: personnel
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur de modification',
      error: error.message
    });
  }
};

// ==================== DELETE ====================
exports.deleteAppui = async (req, res) => {
  try {
    const personnel = await PersonnelAppui.findByIdAndDelete(req.params.id);
    
    if (!personnel) {
      return res.status(404).json({
        success: false,
        message: 'Personnel non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Personnel supprimé'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de suppression',
      error: error.message
    });
  }
};

// ==================== FILTRER PAR ÉTABLISSEMENT ====================
exports.getAppuiByEtablissement = async (req, res) => {
  try {
    const personnel = await PersonnelAppui.find({ 
      nomEtablissement: req.params.nom 
    });
    
    res.status(200).json({
      success: true,
      count: personnel.length,
      data: personnel
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de filtrage',
      error: error.message
    });
  }
};