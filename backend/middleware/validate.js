// middleware/validate.js
const { body, validationResult } = require('express-validator');

// ==================== VALIDATION POUR EMPLOYÉ ====================
exports.validateEmploye = [
  body('matricule')
    .notEmpty().withMessage('Le matricule est requis')
    .isLength({ min: 4, max: 20 }).withMessage('Le matricule doit avoir entre 4 et 20 caractères'),
  
  body('cin')
    .notEmpty().withMessage('Le CIN est requis')
    .isLength({ min: 5, max: 10 }).withMessage('Le CIN doit avoir entre 5 et 10 caractères'),
  
  body('nomFrancais')
    .notEmpty().withMessage('Le nom en français est requis')
    .isLength({ min: 2 }).withMessage('Le nom doit avoir au moins 2 caractères'),
  
  body('prenomFrancais')
    .notEmpty().withMessage('Le prénom en français est requis'),
  
  body('nomArabe')
    .notEmpty().withMessage('الاسم العائلي مطلوب'),
  
  body('prenomArabe')
    .notEmpty().withMessage('الاسم الشخصي مطلوب'),
  
  body('sexe')
    .isIn(['ذكر', 'أنثى']).withMessage('Le sexe doit être ذكر ou أنثى'),
  
  body('situationFamiliale')
    .isIn(['متزوج', 'أعزب', 'مطلق', 'أرمل']).withMessage('Situation familiale invalide'),
  
  body('dateNaissance')
    .isISO8601().withMessage('Date de naissance invalide')
    .toDate(),
  
  body('dateRecrutement')
    .isISO8601().withMessage('Date de recrutement invalide')
    .toDate(),
  
  body('cadreGrade')
    .notEmpty().withMessage('Le grade est requis'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }
    next();
  }
];

// ==================== VALIDATION POUR CADRE EXTERNE ====================
exports.validateExterne = [
  body('cin').notEmpty().withMessage('Le CIN est requis'),
  body('nomArabe').notEmpty().withMessage('الاسم العائلي مطلوب'),
  body('prenomArabe').notEmpty().withMessage('الاسم الشخصي مطلوب'),
  body('sexe').isIn(['ذكر', 'أنثى']).withMessage('Sexe invalide'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }
    next();
  }
];

// ==================== VALIDATION POUR RECHERCHE ====================
exports.validateSearch = (req, res, next) => {
  const { matricule, cin, nom } = req.query;
  
  if (!matricule && !cin && !nom) {
    return res.status(400).json({
      success: false,
      message: 'Au moins un critère de recherche est requis'
    });
  }
  
  next();
};

// ==================== VALIDATION POUR ID MONGOOSE ====================
exports.validateObjectId = (req, res, next) => {
  const id = req.params.id;
  
  if (!id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({
      success: false,
      message: 'ID invalide'
    });
  }
  
  next();
};