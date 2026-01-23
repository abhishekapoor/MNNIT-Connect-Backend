const Timetable = require("../models/timetable");

// GET timetable (Student/Admin)
// Supports filters via query params
exports.getTimetable = async (req, res) => {
  try {
    const data = await Timetable.find(req.query);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD timetable entry (Admin)
exports.addTimetable = async (req, res) => {
  try {
    await Timetable.create(req.body);
    res.status(201).json({ message: "Timetable entry added" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE timetable entry (Admin)
exports.deleteTimetable = async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);
    res.json({ message: "Timetable entry deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
