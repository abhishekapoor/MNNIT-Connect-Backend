const Calendar = require("../models/calendar");

// GET all calendar entries (Student/Admin)
exports.getCalendar = async (req, res) => {
  try {
    const data = await Calendar.find().sort({ date: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD calendar entry (Admin)
exports.addCalendar = async (req, res) => {
  try {
    await Calendar.create(req.body);
    res.status(201).json({ message: "Calendar entry added" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE calendar entry (Admin)
exports.deleteCalendar = async (req, res) => {
  try {
    await Calendar.findByIdAndDelete(req.params.id);
    res.json({ message: "Calendar entry deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
