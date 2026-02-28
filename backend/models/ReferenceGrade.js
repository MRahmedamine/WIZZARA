const mongoose = require('mongoose');

const referenceGradeSchema = new mongoose.Schema({
  code: String,
  libelleArabe: { 
    type: String,
    enum: [
      'متصرف من الدرجة الأولى',
      'متصرف من الدرجة الثانية',
      'متصرف من الدرجة الثالثة',
      'مهندس من الدرجة الممتازة',
      'مهندس رئيس من الدرجة الممتازة',
      'تقني من الدرجة الثانية',
      'تقني من الدرجة الثالثة',
      'محرر من الدرجة الأولى',
      'محرر من الدرجة الثانية',
      'مساعد تقني من الدرجة الأولى',
      'مساعد تقني من الدرجة الثانية',
      'مساعد تقني من الدرجة الثالثة',
      'مساعد إداري من الدرجة الأولى'
    ]
  },
  libelleFrancais: String,
  categorie: String, // متصرف, مهندس, تقني, محرر, مساعد
  ordre: Number
}, { timestamps: true });

module.exports = mongoose.model('ReferenceGrade', referenceGradeSchema);