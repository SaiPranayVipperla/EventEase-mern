const EventHall = require('../models/eventHallModel');

exports.createEventHall = async (req, res) => {
  try {
    const newEventHall = new EventHall(req.body);
    await newEventHall.save();
    res.status(201).json(newEventHall);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAllEventHalls = async (req, res) => {
  try {
    const eventHalls = await EventHall.find();
    res.status(200).json(eventHalls);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEventHallById = async (req, res) => {
  try {
    const eventHall = await EventHall.findById(req.params.id);
    if (!eventHall) return res.status(404).json({ error: "Event hall not found" });
    res.status(200).json(eventHall);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateEventHall = async (req, res) => {
  try {
    const updatedEventHall = await EventHall.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedEventHall) return res.status(404).json({ error: "Event hall not found" });
    res.status(200).json(updatedEventHall);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteEventHall = async (req, res) => {
  try {
    const deletedEventHall = await EventHall.findByIdAndDelete(req.params.id);
    if (!deletedEventHall) return res.status(404).json({ error: "Event hall not found" });
    res.status(200).json({ message: "Event hall deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
