const mongoose = require('mongoose');

const personnelAppuiSchema = new mongoose.Schema({
  // === IDENTIFICATION ===
  cin: { type: String, required: true },
  
  // === NOMS ===
  nomFrancais: String,
  prenomFrancais: String,
  nomArabe: { type: String, required: true },
  prenomArabe: { type: String, required: true },
  
  // === INFORMATIONS PERSONNELLES ===
  sexe: { type: String, enum: ['ذكر', 'أنثى'], required: true },
  situationFamiliale: String,
  dateNaissance: Date,
  
  // === FORMATION ===
  diplome: String,
  specialite: String,
  
  // === PROFESSIONNEL ===
  fonctionActuelle: String,
  dateDebutFonction: Date,
  situationJuridique: String,
  
  // === AFFECTATION ===
  directionRegionale: String,
  directionProvinciale: { type: String, default: 'الصخيرات تمارة' },
  typeEtablissement: String,
  nomEtablissement: String,
  
  // === OBSERVATIONS ===
  observations: String,
  
}, { timestamps: true });

module.exports = mongoose.model('PersonnelAppui', personnelAppuiSchema);