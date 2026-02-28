const mongoose = require('mongoose');

const referenceDiplomeSchema = new mongoose.Schema({
  code: String,
  libelleArabe: { 
    type: String,
    enum: [
      'شهادة الابتدائي',
      'شهادة الإعدادي',
      'شهادة الباكلوريا',
      'شهادة التأهيل المهني',
      'دبلوم تقني ومايعادله',
      'دبلوم الإجازة وما يعادله',
      'دبلوم الماستر وما يعادله',
      'دبلوم مهندس دولة وما يعادله',
      'دبلوم الدكتوراه',
      'دبلوم المعهد الملكي لتكوين الأطر'
    ]
  },
  libelleFrancais: {
    type: String,
    enum: [
      'Certificat d\'études primaires',
      'Brevet d\'enseignement collégial',
      'Baccalauréat',
      'Certificat de qualification professionnelle',
      'Diplôme de technicien',
      'Diplôme de licence',
      'Diplôme de master',
      'Diplôme d\'ingénieur d\'état',
      'Diplôme de doctorat',
      'Diplôme de l\'institut royal'
    ]
  },
  niveau: String // Primaire, Secondaire, Supérieur
}, { timestamps: true });

module.exports = mongoose.model('ReferenceDiplome', referenceDiplomeSchema);