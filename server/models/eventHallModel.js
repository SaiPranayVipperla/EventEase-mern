const mongoose = require('mongoose');

// Predefined amenities options
const availableAmenities = ['Catering', 'Photography/Videography', 'Fireworks'];

const eventHallSchema = new mongoose.Schema({
  name: String,
  location: String,
  maxCapacity: Number,
  pricePerHour: Number,
  amenities: {
    type: [String],
    enum: availableAmenities, 
    default: []
  },
  images: [{ type: String }]
});

module.exports = mongoose.model('EventHall', eventHallSchema);
