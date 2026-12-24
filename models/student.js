const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  filiere: { type: String, required: true },
  note: { type: Number, required: true, min: 0, max: 20 }
});

module.exports = mongoose.model('Student', studentSchema);
