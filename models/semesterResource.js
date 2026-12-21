const mongoose = require("mongoose");

const semesterResourceSchema = new mongoose.Schema(
  {
    course: { type: String, required: true },   // e.g., "B.Tech", "MCA"
    branch: { type: String, required: true },   // e.g., "CSE", "CA"
    semester: { type: Number, required: true }, // e.g., 1
    driveLink: { type: String, required: true, trim: true }, // Master Google Drive folder URL
    description: { type: String, default: "Complete Semester Notes, PYQs & Syllabus" },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

// Enforce exactly one resource link per Course + Branch + Semester
semesterResourceSchema.index({ course: 1, branch: 1, semester: 1 }, { unique: true });

module.exports = mongoose.model("SemesterResource", semesterResourceSchema);
