const mongoose = require('mongoose');

const thingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  userId: { type: String, required: true },
  price: { type: Number, required: true, min: 0 }
});

module.exports = mongoose.model('Thing', thingSchema);
