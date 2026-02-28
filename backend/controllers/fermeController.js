const EtablissementFerme = require('../models/EtablissementFerme');

// ==================== GET ALL ====================
exports.getAllFermes = async (req, res) => {
  try {
    const fermes = await EtablissementFerme.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: fermes.length,
      data: fermes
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
exports.getFermeById = async (req, res) => {
  try {
    const ferme = await EtablissementFerme.findById(req.params.id);
    
    if (!ferme) {
      return res.status(404).json({
        success: false,
        message: 'Établissement non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      data: ferme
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
exports.createFerme = async (req, res) => {
  try {
    const ferme = new EtablissementFerme(req.body);
    const savedFerme = await ferme.save();
    
    res.status(201).json({
      success: true,
      message: 'Établissement fermé ajouté',
      data: savedFerme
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
exports.updateFerme = async (req, res) => {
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
    
    res.status(200).json({
      success: true,
      message: 'Établissement modifié',
      data: ferme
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
exports.deleteFerme = async (req, res) => {
  try {
    const ferme = await EtablissementFerme.findByIdAndDelete(req.params.id);
    
    if (!ferme) {
      return res.status(404).json({
        success: false,
        message: 'Établissement non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Établissement supprimé'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de suppression',
      error: error.message
    });
  }
};

// ==================== FILTRER PAR RAISON ====================
exports.getFermesByRaison = async (req, res) => {
  try {
    const fermes = await EtablissementFerme.find({ 
      raisonFermeture: req.params.raison 
    });
    
    res.status(200).json({
      success: true,
      count: fermes.length,
      data: fermes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de filtrage',
      error: error.message
    });
  }
};

// ==================== STATISTIQUES PAR RAISON ====================
exports.getStatsByRaison = async (req, res) => {
  try {
    const stats = await EtablissementFerme.aggregate([
      { $group: { _id: '$raisonFermeture', count: { $sum: 1 } } }
    ]);
    
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de statistiques',
      error: error.message
    });
  }
};