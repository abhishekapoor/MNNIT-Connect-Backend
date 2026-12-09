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
    const { title, type, date, description } = req.body;
    if (!title || !type || !date) {
      return res.status(400).json({ message: "Title, type, and date are required" });
    }
    const entry = await Calendar.create({
      title: String(title).trim(),
      type: String(type).toUpperCase().trim(),
      date,
      description: description ? String(description).trim() : undefined
    });
    res.status(201).json({ message: "Calendar entry added", data: entry });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE calendar entry (Admin)
exports.deleteCalendar = async (req, res) => {
  try {
    const deleted = await Calendar.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Calendar entry not found" });
    }
    res.json({ message: "Calendar entry deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
