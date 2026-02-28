const express = require('express');
const router = express.Router();
const EmployePermanent = require('../models/EmployePermanent');

// ========== ROUTES PRINCIPALES ==========

// @route   GET /api/employes
// @desc    Récupérer TOUS les employés permanents
// @access  Public
router.get('/', async (req, res) => {
  try {
    const employes = await EmployePermanent.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: employes.length,
      data: employes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/employes/:id
// @desc    Récupérer UN employé par ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const employe = await EmployePermanent.findById(req.params.id);

    if (!employe) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }

    res.json({
      success: true,
      data: employe
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/employes
// @desc    Ajouter un nouvel employé
// @access  Public
router.post('/', async (req, res) => {
  try {
    // Vérifier si le matricule existe déjà
    const matriculeExist = await EmployePermanent.findOne({
      matricule: req.body.matricule
    });

    if (matriculeExist) {
      return res.status(400).json({
        success: false,
        message: 'Ce matricule existe déjà'
      });
    }

    // Vérifier si le CIN existe déjà
    const cinExist = await EmployePermanent.findOne({
      cin: req.body.cin
    });

    if (cinExist) {
      return res.status(400).json({
        success: false,
        message: 'Ce CIN existe déjà'
      });
    }

    const employe = new EmployePermanent(req.body);
    const newEmploye = await employe.save();

    res.status(201).json({
      success: true,
      message: 'Employé ajouté avec succès',
      data: newEmploye
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/employes/:id
// @desc    Modifier un employé
// @access  Public
router.put('/:id', async (req, res) => {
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

    res.json({
      success: true,
      message: 'Employé modifié avec succès',
      data: employe
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/employes/:id
// @desc    Supprimer un employé
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const employe = await EmployePermanent.findByIdAndDelete(req.params.id);

    if (!employe) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Employé supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ========== ROUTES SPÉCIALES ==========

// @route   GET /api/employes/search/matricule/:matricule
// @desc    Rechercher un employé par matricule
router.get('/search/matricule/:matricule', async (req, res) => {
  try {
    const employe = await EmployePermanent.findOne({
      matricule: req.params.matricule
    });

    if (!employe) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }

    res.json({
      success: true,
      data: employe
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/employes/search/cin/:cin
// @desc    Rechercher un employé par CIN
router.get('/search/cin/:cin', async (req, res) => {
  try {
    const employe = await EmployePermanent.findOne({
      cin: req.params.cin
    });

    if (!employe) {
      return res.status(404).json({
        success: false,
        message: 'Employé non trouvé'
      });
    }

    res.json({
      success: true,
      data: employe
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/employes/stats/grade
// @desc    Statistiques par grade
router.get('/stats/grade', async (req, res) => {
  try {
    const stats = await EmployePermanent.aggregate([
      {
        $group: {
          _id: '$cadreGrade',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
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

// @route   GET /api/employes/stats/sexe
// @desc    Statistiques par sexe
router.get('/stats/sexe', async (req, res) => {
  try {
    const stats = await EmployePermanent.aggregate([
      {
        $group: {
          _id: '$sexe',
          count: { $sum: 1 }
        }
      }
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

// @route   GET /api/employes/stats/etablissement
// @desc    Statistiques par établissement
router.get('/stats/etablissement', async (req, res) => {
  try {
    const stats = await EmployePermanent.aggregate([
      {
        $group: {
          _id: '$nomEtablissement',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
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

// @route   GET /api/employes/filter/statut/:statut
// @desc    Filtrer les employés par statut
router.get('/filter/statut/:statut', async (req, res) => {
  try {
    const employes = await EmployePermanent.find({
      statut: req.params.statut
    });

    res.json({
      success: true,
      count: employes.length,
      data: employes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;