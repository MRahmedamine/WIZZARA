const mongoose = require('mongoose');

const etablissementFermeSchema = new mongoose.Schema({
  directionRegionale: String,
  directionProvinciale: { type: String, default: 'الصخيرات تمارة' },
  typeFermeture: String, // مؤسسات الشباب, المؤسسات النسوية, مراكز حماية الطفولة
  categorie: String, // دار الشباب, مركز الإستقبال, النادي النسوي, روض الأطفال
  nomEtablissement: { type: String, required: true },
  distanceSiege: Number, // المسافة بالمتر أو الكيلومتر
  raisonFermeture: { 
    type: String,
    // أسباب: انعدام التأطير, انعدام التجهيز, عدم صلاحية المؤسسة, أخرى
  },
  milieu: { type: String, enum: ['حضرية', 'قروية'] },
  dateFermeture: Date,
  observations: String,
}, { timestamps: true });

module.exports = mongoose.model('EtablissementFerme', etablissementFermeSchema);
