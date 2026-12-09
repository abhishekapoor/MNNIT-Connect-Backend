const express = require("express");
const router = express.Router();
const Timetable = require("../models/timetable");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const {
  getCalendar,
  addCalendar,
  deleteCalendar
} = require("../controllers/academicController");

// Calendar routes
router.get("/calendar", getCalendar);
router.post("/calendar", verifyToken, isAdmin, addCalendar);
router.delete("/calendar/:id", verifyToken, isAdmin, deleteCalendar);

// ===============================
// CREATE TIMETABLE ENTRY (ADMIN)
// ===============================
router.post("/timetable", verifyToken, isAdmin, async (req, res) => {
  try {
    const {
      branch,
      year,
      section,
      day,
      subject,
      faculty,
      room,
      startTime,
      endTime
    } = req.body;

    // Basic validation
    if (!branch || !year || !day || !subject || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    const timetable = await Timetable.create({
      branch,
      year,
      section,
      day,
      subject,
      faculty,
      room,
      startTime,
      endTime
    });

    res.status(201).json({
      success: true,
      message: "Timetable entry created",
      data: timetable
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
});


// ===============================
// GET TIMETABLE (STUDENT)
// ===============================
router.get("/", async (req, res) => {
  try {
    const { branch, year, section, day } = req.query;

    const filter = {};
    if (branch) filter.branch = branch;
    if (year) filter.year = year;
    if (section) filter.section = section;
    if (day) filter.day = day;

    const timetable = await Timetable.find(filter).sort({
      day: 1,
      startTime: 1
    });

    res.status(200).json({
      success: true,
      count: timetable.length,
      data: timetable
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
});


// ===============================
// UPDATE TIMETABLE (ADMIN)
// ===============================
router.put("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const updated = await Timetable.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Timetable entry not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Timetable updated",
      data: updated
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
});


// ===============================
// DELETE TIMETABLE (ADMIN)
// ===============================
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const deleted = await Timetable.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Timetable entry not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Timetable entry deleted"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
});


module.exports = router;
