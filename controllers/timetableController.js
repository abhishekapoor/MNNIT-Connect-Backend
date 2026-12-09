const Timetable = require("../models/timetable");

// GET timetable (Student/Admin)
// Supports sanitized filters via query params: branch, year, section, day
exports.getTimetable = async (req, res) => {
  try {
    const { branch, year, section, day } = req.query;
    const filter = {};
    if (branch && typeof branch === "string") filter.branch = branch;
    if (year !== undefined && year !== "") {
      const parsedYear = Number(year);
      if (!Number.isNaN(parsedYear)) filter.year = parsedYear;
    }
    if (section && typeof section === "string") filter.section = section;
    if (day && typeof day === "string") filter.day = day;

    const data = await Timetable.find(filter).sort({ day: 1, startTime: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD timetable entry (Admin)
exports.addTimetable = async (req, res) => {
  try {
    const { branch, year, section, day, subject, faculty, room, startTime, endTime } = req.body;
    if (!branch || !year || !day || !subject || !startTime || !endTime) {
      return res.status(400).json({ message: "branch, year, day, subject, startTime, and endTime are required" });
    }
    const entry = await Timetable.create({
      branch: String(branch).trim(),
      year: Number(year),
      section: section ? String(section).trim() : undefined,
      day: String(day).trim(),
      subject: String(subject).trim(),
      faculty: faculty ? String(faculty).trim() : undefined,
      room: room ? String(room).trim() : undefined,
      startTime: String(startTime).trim(),
      endTime: String(endTime).trim()
    });
    res.status(201).json({ message: "Timetable entry added", data: entry });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE timetable entry (Admin)
exports.updateTimetable = async (req, res) => {
  try {
    const allowedFields = ["branch", "year", "section", "day", "subject", "faculty", "room", "startTime", "endTime"];
    const updates = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        updates[key] = key === "year" ? Number(req.body[key]) : req.body[key];
      }
    }
    const updated = await Timetable.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!updated) {
      return res.status(404).json({ message: "Timetable entry not found" });
    }
    res.json({ message: "Timetable entry updated", data: updated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE timetable entry (Admin)
exports.deleteTimetable = async (req, res) => {
  try {
    const deleted = await Timetable.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Timetable entry not found" });
    }
    res.json({ message: "Timetable entry deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
