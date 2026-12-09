const express = require("express");
const router = express.Router();
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const {
  getTimetable,
  addTimetable,
  updateTimetable,
  deleteTimetable
} = require("../controllers/timetableController");

// Get timetable entries (supports query params: branch, year, section, day)
router.get("/", verifyToken, getTimetable);

// Add timetable entry (Admin only)
router.post("/", verifyToken, isAdmin, addTimetable);

// Update timetable entry (Admin only)
router.put("/:id", verifyToken, isAdmin, updateTimetable);

// Delete timetable entry (Admin only)
router.delete("/:id", verifyToken, isAdmin, deleteTimetable);

module.exports = router;