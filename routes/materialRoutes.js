const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const {
  getMaterials,
  getMaterialById,
  addMaterial,
  updateMaterial,
  deleteMaterial
} = require("../controllers/materialController");

// GET all materials
router.get("/", getMaterials);

// GET single material
router.get("/:id", getMaterialById);

// CREATE material (protected)
router.post("/", verifyToken, addMaterial);

// UPDATE material (protected)
router.put("/:id", verifyToken, updateMaterial);

// DELETE material (protected)
router.delete("/:id", verifyToken, deleteMaterial);

module.exports = router;