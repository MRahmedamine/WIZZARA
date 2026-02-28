const mongoose = require('mongoose');

const referenceStatutSchema = new mongoose.Schema({
  code: String,
  libelleArabe: { 
    type: String, 
    enum: ['قار', 'رهن الإشارة', 'متابعة الدراسة', 'استيداع', 'الحاق']
  },
  libelleFrancais: {
    type: String,
    enum: ['Permanent', 'Mis à disposition', 'En formation', 'En congé', 'Détaché']
  }
}, { timestamps: true });

module.exports = mongoose.model('ReferenceStatut', referenceStatutSchema);