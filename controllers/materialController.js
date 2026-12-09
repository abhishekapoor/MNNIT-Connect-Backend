const StudyMaterial = require("../models/material");

// GET all materials
exports.getMaterials = async (req, res) => {
  try {
    const { category, subject, search, branch, semester } = req.query;
    let query = {};

    if (category) {
      query.type = category.toUpperCase();
    }

    if (subject) {
      query.subject = subject;
    }

    if (branch) {
      query.branch = branch;
    }

    if (semester) {
      query.semester = Number(semester);
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } }
      ];
    }

    const materials = await StudyMaterial.find(query)
      .populate("uploadedBy", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      materials: materials,
      total: materials.length
    });
  } catch (err) {
    console.error("Error fetching materials:", err);
    res.status(500).json({
      success: false,
      message: "Error fetching materials",
      error: err.message
    });
  }
};

// GET single material
exports.getMaterialById = async (req, res) => {
  try {
    const material = await StudyMaterial.findById(req.params.id)
      .populate("uploadedBy", "name email");

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material not found"
      });
    }

    res.json({
      success: true,
      material: material
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching material"
    });
  }
};

// CREATE material
exports.addMaterial = async (req, res) => {
  try {
    const { title, subject, type, fileUrl, branch, semester } = req.body;
    const resolvedFileUrl = req.file
      ? `/uploads/materials/${req.file.filename}`
      : fileUrl;

    if (!title || !subject || !resolvedFileUrl || !type) {
      return res.status(400).json({
        success: false,
        message: "Title, subject, type, and file or link are required"
      });
    }

    const normalizedType = type.toUpperCase();
    if (!["NOTES", "PPT", "PYQ", "LINK"].includes(normalizedType)) {
      return res.status(400).json({
        success: false,
        message: "Type must be one of NOTES, PPT, PYQ, or LINK"
      });
    }

    const parsedSemester = semester ? Number(semester) : 1;
    if (Number.isNaN(parsedSemester) || parsedSemester < 1 || parsedSemester > 8) {
      return res.status(400).json({
        success: false,
        message: "Semester must be a number between 1 and 8"
      });
    }

    const material = new StudyMaterial({
      title: title.trim(),
      subject: subject.trim(),
      type: normalizedType,
      fileUrl: resolvedFileUrl,
      branch: (branch || "ALL").trim(),
      semester: parsedSemester,
      uploadedBy: req.user.id
    });

    await material.save();
    await material.populate("uploadedBy", "name email");

    res.status(201).json({
      success: true,
      message: "Material uploaded successfully",
      material: material
    });
  } catch (err) {
    console.error("Error creating material:", err);
    res.status(400).json({
      success: false,
      message: err.message || "Error uploading material",
      error: err.message
    });
  }
};

// UPDATE material
exports.updateMaterial = async (req, res) => {
  try {
    const { title, subject, type, branch, semester, fileUrl } = req.body;
    const material = await StudyMaterial.findById(req.params.id);

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material not found"
      });
    }

    if (material.uploadedBy?.toString() !== req.user.id && req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this material"
      });
    }

    if (title) material.title = title;
    if (subject) material.subject = subject;
    if (type) material.type = type.toUpperCase();
    if (branch) material.branch = branch;
    if (semester) material.semester = Number(semester);
    if (fileUrl) material.fileUrl = fileUrl;

    await material.save();
    await material.populate("uploadedBy", "name email");

    res.json({
      success: true,
      message: "Material updated successfully",
      material: material
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error updating material"
    });
  }
};

// DELETE material
exports.deleteMaterial = async (req, res) => {
  try {
    const material = await StudyMaterial.findById(req.params.id);

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material not found"
      });
    }

    if (material.uploadedBy?.toString() !== req.user.id && req.user.role !== "ADMIN") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this material"
      });
    }

    await StudyMaterial.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Material deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error deleting material"
    });
  }
};
