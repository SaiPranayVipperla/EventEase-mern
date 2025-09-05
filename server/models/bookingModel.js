const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  eventHallId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'EventHall',
    required: true
  },
  eventType: {
    type: String,
    required: true,
    enum: ['Wedding', 'Birthday Party', 'Conference', 'Engagement', 'Corporate Meeting'],
    trim: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    min: 1,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'confirmed'
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  amenities: {
    type: [String],
    enum: ['Catering', 'Photography/Videography', 'Fireworks'],
    default: []
  }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);