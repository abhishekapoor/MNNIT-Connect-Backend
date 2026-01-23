const StudyMaterial = require("../models/studymaterial");

// GET materials (students/admin) with filters
exports.getMaterials = async (req, res) => {
  try {
    const materials = await StudyMaterial.find(req.query).sort({ createdAt: -1 });
    res.json(materials);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD material (admin)
exports.addMaterial = async (req, res) => {
  try {
    await StudyMaterial.create({
      ...req.body,
      uploadedBy: req.user.id
    });
    res.status(201).json({ message: "Study material uploaded" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE material (admin)
exports.deleteMaterial = async (req, res) => {
  try {
    await StudyMaterial.findByIdAndDelete(req.params.id);
    res.json({ message: "Study material deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
