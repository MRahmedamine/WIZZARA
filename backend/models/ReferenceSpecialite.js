const mongoose = require('mongoose');

const referenceSpecialiteSchema = new mongoose.Schema({
  code: String,
  libelleArabe: { 
    type: String,
    enum: [
      'حماية الطفولة',
      'الشباب',
      'طفولة صغرى',
      'الرياضة',
      'الإنعاش النسوي',
      'التنشيط السوسيوثقافي',
      'التسيير الإداري',
      'التدقيق ومراقبة التسيير',
      'التدبير المالي والمحاسبة',
      'تدبير المقاولات',
      'الإعلاميات',
      'القانون',
      'الآداب العربية',
      'علم النفس',
      'علم الاجتماع',
      'الدراسات الإسلامية',
      'الجغرافيا',
      'علوم التربية',
      'علوم التواصل'
    ]
  },
  libelleFrancais: String,
  domaine: String // Administration, Technique, Social, Sportif, Éducatif
}, { timestamps: true });

module.exports = mongoose.model('ReferenceSpecialite', referenceSpecialiteSchema);