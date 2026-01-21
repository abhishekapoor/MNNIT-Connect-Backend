const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema(
  {
    branch: { type: String, required: true },   // CSE, ECE, ME, etc.
    year: { type: Number, required: true },     // 1,2,3,4
    section: { type: String },                  // A/B (optional)
    day: { type: String, required: true },      // Monday...
    subject: { type: String, required: true },
    faculty: { type: String },
    room: { type: String },
    startTime: { type: String, required: true },// "10:00"
    endTime: { type: String, required: true }   // "11:00"
  },
  { timestamps: true }
);

module.exports = mongoose.model("Timetable", timetableSchema);
