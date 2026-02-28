const express = require('express');
const router = express.Router();
const ReferenceSexe = require('../models/ReferenceSexe');
const ReferenceSituation = require('../models/ReferenceSituation');
const ReferenceStatut = require('../models/ReferenceStatut');
const ReferenceGrade = require('../models/ReferenceGrade');
const ReferenceDiplome = require('../models/ReferenceDiplome');
const ReferenceSpecialite = require('../models/ReferenceSpecialite');

// ========== RÉFÉRENCE SEXE ==========
router.get('/sexes', async (req, res) => {
  try {
    const sexes = await ReferenceSexe.find();
    res.json({ success: true, data: sexes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/sexes', async (req, res) => {
  try {
    const sexe = new ReferenceSexe(req.body);
    await sexe.save();
    res.status(201).json({ success: true, data: sexe });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// ========== RÉFÉRENCE SITUATION FAMILIALE ==========
router.get('/situations', async (req, res) => {
  try {
    const situations = await ReferenceSituation.find();
    res.json({ success: true, data: situations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/situations', async (req, res) => {
  try {
    const situation = new ReferenceSituation(req.body);
    await situation.save();
    res.status(201).json({ success: true, data: situation });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// ========== RÉFÉRENCE STATUT ==========
router.get('/statuts', async (req, res) => {
  try {
    const statuts = await ReferenceStatut.find();
    res.json({ success: true, data: statuts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/statuts', async (req, res) => {
  try {
    const statut = new ReferenceStatut(req.body);
    await statut.save();
    res.status(201).json({ success: true, data: statut });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// ========== RÉFÉRENCE GRADE ==========
router.get('/grades', async (req, res) => {
  try {
    const grades = await ReferenceGrade.find().sort({ ordre: 1 });
    res.json({ success: true, data: grades });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/grades', async (req, res) => {
  try {
    const grade = new ReferenceGrade(req.body);
    await grade.save();
    res.status(201).json({ success: true, data: grade });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// ========== RÉFÉRENCE DIPLÔME ==========
router.get('/diplomes', async (req, res) => {
  try {
    const diplomes = await ReferenceDiplome.find();
    res.json({ success: true, data: diplomes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/diplomes', async (req, res) => {
  try {
    const diplome = new ReferenceDiplome(req.body);
    await diplome.save();
    res.status(201).json({ success: true, data: diplome });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// ========== RÉFÉRENCE SPÉCIALITÉ ==========
router.get('/specialites', async (req, res) => {
  try {
    const specialites = await ReferenceSpecialite.find();
    res.json({ success: true, data: specialites });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post('/specialites', async (req, res) => {
  try {
    const specialite = new ReferenceSpecialite(req.body);
    await specialite.save();
    res.status(201).json({ success: true, data: specialite });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// ========== ROUTE GLOBALE POUR TOUTES LES RÉFÉRENCES ==========
router.get('/all', async (req, res) => {
  try {
    const [sexes, situations, statuts, grades, diplomes, specialites] = await Promise.all([
      ReferenceSexe.find(),
      ReferenceSituation.find(),
      ReferenceStatut.find(),
      ReferenceGrade.find(),
      ReferenceDiplome.find(),
      ReferenceSpecialite.find()
    ]);
    
    res.json({
      success: true,
      data: {
        sexes,
        situations,
        statuts,
        grades,
        diplomes,
        specialites
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;