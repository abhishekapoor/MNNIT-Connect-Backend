const express = require("express");
const router = express.Router();

const {
  getEvents,
  getEventById,
  addEvent,
  updateEvent,
  deleteEvent,
  registerEvent,
  unregisterEvent,
  getUpcomingEvents
} = require("../controllers/eventController");

const {
  verifyToken,
  isAdmin,
  isClubAdmin
} = require("../middleware/authMiddleware");

// Public routes
router.get("/", getEvents);
router.get("/upcoming", getUpcomingEvents);
router.get("/:id", getEventById);

// Protected routes
router.post("/", verifyToken, isClubAdmin, addEvent);
router.put("/:id", verifyToken, isClubAdmin, updateEvent);
router.delete("/:id", verifyToken, isClubAdmin, deleteEvent);

// Event registration (Student)
router.post("/:id/register", verifyToken, registerEvent);
router.post("/:id/unregister", verifyToken, unregisterEvent);

module.exports = router;
