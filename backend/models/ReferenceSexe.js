const mongoose = require('mongoose');

const referenceSexeSchema = new mongoose.Schema({
  code: String,
  libelleArabe: String,
  libelleFrancais: String,
}, { timestamps: true });

module.exports = mongoose.model('ReferenceSexe', referenceSexeSchema);