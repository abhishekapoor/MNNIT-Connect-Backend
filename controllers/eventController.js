const Event = require("../models/event");

// GET all upcoming events
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ eventDate: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD event (Admin / Club Admin)
exports.addEvent = async (req, res) => {
  try {
    await Event.create({
      ...req.body,
      createdBy: req.user.id
    });
    res.status(201).json({ message: "Event created successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE event (Admin)
exports.deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
