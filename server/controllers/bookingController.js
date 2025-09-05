const nodemailer = require('nodemailer');
const EventBooking = require('../models/bookingModel');
const User = require('../models/userModel'); // assuming you have a User model to fetch user info

// Configure the transporter using an SMTP service (using Gmail as an example)
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can replace this with your preferred email service provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS          
  }
});

exports.createBooking = async (req, res) => {
  const {
    eventHallId,
    eventType,
    startDate,
    endDate,
    duration,
    totalPrice,
    amenities = [] // Provide default empty array if amenities is not passed
  } = req.body;

  const userId = req.user.id; // From authenticated JWT

  try {
    // Check if the hall is already booked for the selected start date
    const existingBooking = await EventBooking.findOne({
      eventHallId,
      startDate
    });

    if (existingBooking) {
      return res.status(400).json({
        message: 'Event hall is already booked for the selected date'
      });
    }

    // Create a new booking
    const newBooking = new EventBooking({
      userId,
      eventHallId,
      eventType,
      startDate,
      endDate,
      duration,
      totalPrice,
      amenities, // Add amenities here (default empty array if not provided)
      status: 'confirmed' // explicitly set to confirmed
    });

    await newBooking.save();

    // Get user details from User model
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Send email to the user
    const mailOptions = {
      from: process.env.EMAIL_USER, // Your email address
      to: user.email,              // Recipient email (the user who booked)
      subject: 'Event Booking Confirmation',
      text: `Dear ${user.username},\n\nYour event booking for ${eventType} at ${eventHallId} has been confirmed.\nEvent Details:\nStart Date: ${startDate}\nEnd Date: ${endDate}\nDuration: ${duration} hours\nTotal Price: $${totalPrice}\nAmenities: ${amenities.join(', ')}\n\nThank you for choosing us!\n\nBest regards,\nEvent Management Team`
    };

    // Send the email asynchronously
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log('Error sending email:', error);
      } else {
        console.log('Email sent:', info.response);
      }
    });

    res.status(201).json({
      message: 'Event booked successfully and confirmation email sent!',
      booking: newBooking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error booking event',
      error: error.message
    });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await EventBooking.find().populate('userId eventHallId');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving bookings', error: error.message });
  }
};

exports.getBookingById = async (req, res) => {
  const { id } = req.params;
  try {
    const booking = await EventBooking.findById(id).populate('userId eventHallId');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving booking', error: error.message });
  }
};
