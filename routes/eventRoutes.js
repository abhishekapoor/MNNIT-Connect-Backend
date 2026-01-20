const express = require("express");
const router = express.Router();

const {
  getEvents,
  addEvent,
  deleteEvent
} = require("../controllers/eventController");

const {
  verifyToken,
  isAdmin,
  isClubAdmin
} = require("../middleware/authMiddleware");

// Public
router.get("/", getEvents);

// Protected
router.post("/", verifyToken, isClubAdmin, addEvent);
router.delete("/:id", verifyToken, isAdmin, deleteEvent);

module.exports = router;
