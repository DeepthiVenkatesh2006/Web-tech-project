const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  line: String,
  current: String,
  nextStop: String,
  eta: String,
  lat: Number,
  lng: Number,
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Vehicle', vehicleSchema);