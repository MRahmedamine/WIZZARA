const mongoose = require('mongoose');

const referenceSituationSchema = new mongoose.Schema({
  code: String,
  libelleArabe: { type: String, required: true },
  libelleFrancais: String,
}, { timestamps: true });

module.exports = mongoose.model('ReferenceSituation', referenceSituationSchema);