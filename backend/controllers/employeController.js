const EmployePermanent = require('../models/EmployePermanent');

// ==================== GET ALL ====================
exports.getAllEmployes = async (req, res) => {
  try {
    const employes = await EmployePermanent.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: employes.length,
      data: employes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des employés',
      error: error.message
    });
  }
};

// ==================== GET ONE BY ID ====================
exports.getEmployeById = async (req, res) => {
  try {
    const employe = await EmployePermanent.findById(req.params.id);
    
    if (!employe) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      data: employe
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de l\'employé',
      error: error.message
    });
  }
};

// ==================== CREATE ====================
exports.createEmploye = async (req, res) => {
  try {
    // Vérifier si le matricule existe déjà
    const matriculeExist = await EmployePermanent.findOne({ matricule: req.body.matricule });
    if (matriculeExist) {
      return res.status(400).json({
        success: false,
        message: 'Ce matricule existe déjà'
      });
    }
    
    // Vérifier si le CIN existe déjà
    const cinExist = await EmployePermanent.findOne({ cin: req.body.cin });
    if (cinExist) {
      return res.status(400).json({
        success: false,
        message: 'Ce CIN existe déjà'
      });
    }
    
    const employe = new EmployePermanent(req.body);
    const savedEmploye = await employe.save();
    
    res.status(201).json({
      success: true,
      message: 'Employé créé avec succès',
      data: savedEmploye
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur lors de la création de l\'employé',
      error: error.message
    });
  }
};

// ==================== UPDATE ====================
exports.updateEmploye = async (req, res) => {
  try {
    const employe = await EmployePermanent.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!employe) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Employé modifié avec succès',
      data: employe
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Erreur lors de la modification',
      error: error.message
    });
  }
};

// ==================== DELETE ====================
exports.deleteEmploye = async (req, res) => {
  try {
    const employe = await EmployePermanent.findByIdAndDelete(req.params.id);
    
    if (!employe) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Employé supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression',
      error: error.message
    });
  }
};

// ==================== RECHERCHE PAR MATRICULE ====================
exports.getEmployeByMatricule = async (req, res) => {
  try {
    const employe = await EmployePermanent.findOne({ matricule: req.params.matricule });
    
    if (!employe) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      data: employe
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de recherche',
      error: error.message
    });
  }
};

// ==================== RECHERCHE PAR CIN ====================
exports.getEmployeByCin = async (req, res) => {
  try {
    const employe = await EmployePermanent.findOne({ cin: req.params.cin });
    
    if (!employe) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      data: employe
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de recherche',
      error: error.message
    });
  }
};

// ==================== STATISTIQUES PAR GRADE ====================
exports.getStatsByGrade = async (req, res) => {
  try {
    const stats = await EmployePermanent.aggregate([
      { $group: { _id: '$cadreGrade', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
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

// ==================== STATISTIQUES PAR SEXE ====================
exports.getStatsBySexe = async (req, res) => {
  try {
    const stats = await EmployePermanent.aggregate([
      { $group: { _id: '$sexe', count: { $sum: 1 } } }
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

// ==================== STATISTIQUES PAR ÉTABLISSEMENT ====================
exports.getStatsByEtablissement = async (req, res) => {
  try {
    const stats = await EmployePermanent.aggregate([
      { $group: { _id: '$nomEtablissement', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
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

// ==================== FILTRER PAR STATUT ====================
exports.getEmployesByStatut = async (req, res) => {
  try {
    const employes = await EmployePermanent.find({ statut: req.params.statut });
    
    res.status(200).json({
      success: true,
      count: employes.length,
      data: employes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur de filtrage',
      error: error.message
    });
  }
};