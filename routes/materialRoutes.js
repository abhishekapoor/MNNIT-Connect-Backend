const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");

// Get all materials
router.get("/", async (req, res) => {
  try {
    res.json({ message: "Get all materials", materials: [] });
  } catch (error) {
    res.status(500).json({ message: "Error fetching materials", error: error.message });
  }
});

// Create material (protected)
router.post("/", verifyToken, async (req, res) => {
  try {
    res.status(201).json({ message: "Material created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error creating material", error: error.message });
  }
});

module.exports = router;