const ReferenceSexe = require('../models/ReferenceSexe');
const ReferenceSituation = require('../models/ReferenceSituation');
const ReferenceStatut = require('../models/ReferenceStatut');
const ReferenceGrade = require('../models/ReferenceGrade');
const ReferenceDiplome = require('../models/ReferenceDiplome');
const ReferenceSpecialite = require('../models/ReferenceSpecialite');

// ==================== SEXES ====================
exports.getAllSexes = async (req, res) => {
  try {
    const sexes = await ReferenceSexe.find();
    res.status(200).json({ success: true, data: sexes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createSexe = async (req, res) => {
  try {
    const sexe = new ReferenceSexe(req.body);
    await sexe.save();
    res.status(201).json({ success: true, data: sexe });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==================== SITUATIONS FAMILIALES ====================
exports.getAllSituations = async (req, res) => {
  try {
    const situations = await ReferenceSituation.find();
    res.status(200).json({ success: true, data: situations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createSituation = async (req, res) => {
  try {
    const situation = new ReferenceSituation(req.body);
    await situation.save();
    res.status(201).json({ success: true, data: situation });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==================== STATUTS ====================
exports.getAllStatuts = async (req, res) => {
  try {
    const statuts = await ReferenceStatut.find();
    res.status(200).json({ success: true, data: statuts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createStatut = async (req, res) => {
  try {
    const statut = new ReferenceStatut(req.body);
    await statut.save();
    res.status(201).json({ success: true, data: statut });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==================== GRADES ====================
exports.getAllGrades = async (req, res) => {
  try {
    const grades = await ReferenceGrade.find().sort({ ordre: 1 });
    res.status(200).json({ success: true, data: grades });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createGrade = async (req, res) => {
  try {
    const grade = new ReferenceGrade(req.body);
    await grade.save();
    res.status(201).json({ success: true, data: grade });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==================== DIPLÔMES ====================
exports.getAllDiplomes = async (req, res) => {
  try {
    const diplomes = await ReferenceDiplome.find();
    res.status(200).json({ success: true, data: diplomes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createDiplome = async (req, res) => {
  try {
    const diplome = new ReferenceDiplome(req.body);
    await diplome.save();
    res.status(201).json({ success: true, data: diplome });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==================== SPÉCIALITÉS ====================
exports.getAllSpecialites = async (req, res) => {
  try {
    const specialites = await ReferenceSpecialite.find();
    res.status(200).json({ success: true, data: specialites });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createSpecialite = async (req, res) => {
  try {
    const specialite = new ReferenceSpecialite(req.body);
    await specialite.save();
    res.status(201).json({ success: true, data: specialite });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==================== TOUTES LES RÉFÉRENCES ====================
exports.getAllReferences = async (req, res) => {
  try {
    const [sexes, situations, statuts, grades, diplomes, specialites] = await Promise.all([
      ReferenceSexe.find(),
      ReferenceSituation.find(),
      ReferenceStatut.find(),
      ReferenceGrade.find(),
      ReferenceDiplome.find(),
      ReferenceSpecialite.find()
    ]);
    
    res.status(200).json({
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
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};