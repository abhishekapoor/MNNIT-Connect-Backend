const SemesterResource = require("../models/semesterResource");
const User = require("../models/user");

// ADMIN: Create or update the Drive link for a specific Course + Branch + Semester
// POST /api/admin/semester-resource
exports.upsertSemesterResource = async (req, res) => {
  try {
    const { course, branch, semester, driveLink, description } = req.body;

    if (!course || !branch || !semester || !driveLink) {
      return res.status(400).json({ message: "Course, branch, semester, and Drive link are required." });
    }

    const resource = await SemesterResource.findOneAndUpdate(
      { course, branch, semester: Number(semester) },
      {
        $set: {
          driveLink: driveLink.trim(),
          description: description?.trim() || "Complete Semester Notes, PYQs & Syllabus",
          updatedBy: req.user.id,
        },
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({ message: "Semester study material link saved!", resource });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ADMIN: View all configured semester links
// GET /api/admin/semester-resources
exports.getAllSemesterResources = async (req, res) => {
  try {
    const resources = await SemesterResource.find().sort({ course: 1, branch: 1, semester: 1 });
    res.json({ resources });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// STUDENT: Get the single Drive link matching their own Course + Branch + Semester
// GET /api/student/study-material
exports.getMySemesterResource = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const resource = await SemesterResource.findOne({
      course: user.course,
      branch: user.branch,
      semester: user.semester,
    });

    res.json({ resource: resource || null });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
