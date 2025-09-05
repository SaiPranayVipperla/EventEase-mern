const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const protect = require('../middlewares/authMiddleware'); // Import the protect middleware

// Route to create a new booking (protected route)
router.post('/', protect, bookingController.createBooking);

// Route to get all bookings (optional, might be protected depending on your requirements)
router.get('/', protect, bookingController.getAllBookings);

// Route to get a single booking by ID (optional, might be protected depending on your requirements)
router.get('/:id', protect, bookingController.getBookingById);

module.exports = router;
