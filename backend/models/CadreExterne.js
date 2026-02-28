const mongoose = require('mongoose');

const cadreExterneSchema = new mongoose.Schema({
  // === IDENTIFICATION ===
  matricule: String, // Peut être vide pour certains
  cin: { type: String, required: true },
  
  // === NOMS ===
  nomFrancais: String,
  prenomFrancais: String,
  nomArabe: { type: String, required: true },
  prenomArabe: { type: String, required: true },
  
  // === INFORMATIONS PERSONNELLES ===
  sexe: { type: String, enum: ['ذكر', 'أنثى'], required: true },
  situationFamiliale: { type: String, enum: ['متزوج', 'أعزب', 'مطلق', 'أرمل'] },
  dateNaissance: Date,
  
  // === FORMATION ===
  diplome: String,
  specialite: String,
  
  // === PROFESSIONNEL ===
  cadreGrade: String,
  fonctionActuelle: String,
  organismeOrigine: { 
    type: String,
    // مثل: الجماعة الحضرية, الإنعاش الوطني, وزارة الصناعة التقليدية, إدارة السجون
  },
  dateMisADisposition: Date,
  
  // === AFFECTATION ===
  region: { type: String, default: 'الرباط سلا القنيطرة' },
  directionProvinciale: { type: String, default: 'الصخيرات تمارة' },
  typeEtablissement: String,
  nomEtablissement: String,
  
  // === OBSERVATIONS ===
  observations: String,
  
}, { timestamps: true });

module.exports = mongoose.model('CadreExterne', cadreExterneSchema);