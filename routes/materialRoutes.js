const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const {
  getMaterials,
  getMaterialById,
  addMaterial,
  updateMaterial,
  deleteMaterial
} = require("../controllers/materialController");

const uploadDir = path.join(__dirname, "..", "uploads", "materials");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }
});

// GET all materials
router.get("/", getMaterials);

// GET single material
router.get("/:id", getMaterialById);

// CREATE material (protected, supports multipart file upload or JSON fileUrl)
router.post("/", verifyToken, upload.single("file"), addMaterial);

// UPDATE material (protected)
router.put("/:id", verifyToken, updateMaterial);

// DELETE material (protected)
router.delete("/:id", verifyToken, deleteMaterial);

module.exports = router;