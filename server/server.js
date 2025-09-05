require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const eventHallRoutes = require('./routes/eventHallRoutes');
const userRoutes = require('./routes/userRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Atlas connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Serve static images from the 'images' folder
app.use('/images', express.static(path.join(__dirname, 'images')));

// API Routes
app.use('/api/eventhalls', eventHallRoutes);
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('EventEase backend is running...');
});

// Start server
app.listen(5000, () => console.log('Server running on port 5000'));
