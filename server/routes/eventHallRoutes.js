const express = require('express');
const router = express.Router();
const {
  createEventHall,
  getAllEventHalls,
  getEventHallById,
  updateEventHall,
  deleteEventHall
} = require('../controllers/eventHallController');

// GET all event halls
router.get('/', getAllEventHalls);

// POST a new event hall
router.post('/', createEventHall);

// GET a single hall by ID
router.get('/:id', getEventHallById);

// PUT update an event hall
router.put('/:id', updateEventHall);

// DELETE an event hall
router.delete('/:id', deleteEventHall);

module.exports = router;
