const CadreExterne = require('../models/CadreExterne');

// ==================== GET ALL ====================
exports.getAllExternes = async (req, res) => {
  try {
    const externes = await CadreExterne.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: externes.length,
      data: externes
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
exports.getExterneById = async (req, res) => {
  try {
    const externe = await CadreExterne.findById(req.params.id);
    
    if (!externe) {
      return res.status(404).json({
        success: false,
        message: 'Cadre externe non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      data: externe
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
exports.createExterne = async (req, res) => {
  try {
    const externe = new CadreExterne(req.body);
    const savedExterne = await externe.save();
    
    res.status(201).json({
      success: true,
      message: 'Cadre externe ajouté avec succès',
      data: savedExterne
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
exports.updateExterne = async (req, res) => {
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
    
    res.status(200).json({
      success: true,
      message: 'Cadre externe modifié',
      data: externe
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
exports.deleteExterne = async (req, res) => {
  try {
    const externe = await CadreExterne.findByIdAndDelete(req.params.id);
    
    if (!externe) {
      return res.status(404).json({
        success: false,
        message: 'Cadre externe non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Cadre externe supprimé'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de suppression',
      error: error.message
    });
  }
};

// ==================== FILTRER PAR ORGANISME ====================
exports.getExternesByOrganisme = async (req, res) => {
  try {
    const externes = await CadreExterne.find({ 
      organismeOrigine: req.params.organisme 
    });
    
    res.status(200).json({
      success: true,
      count: externes.length,
      data: externes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de filtrage',
      error: error.message
    });
  }
};