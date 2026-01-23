const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");

// Get user timetable
router.get("/", verifyToken, async (req, res) => {
  try {
    res.json({ message: "Get user timetable", timetable: [] });
  } catch (error) {
    res.status(500).json({ message: "Error fetching timetable", error: error.message });
  }
});

// Update timetable (protected)
router.put("/", verifyToken, async (req, res) => {
  try {
    res.json({ message: "Timetable updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating timetable", error: error.message });
  }
});

module.exports = router;