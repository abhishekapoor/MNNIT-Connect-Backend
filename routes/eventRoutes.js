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
  isAdmin
} = require("../middleware/authMiddleware");

// Public routes
router.get("/", getEvents);
router.get("/upcoming", getUpcomingEvents);
router.get("/:id", getEventById);

// Protected routes
router.post("/", verifyToken, isAdmin, addEvent);
router.put("/:id", verifyToken, isAdmin, updateEvent);
router.delete("/:id", verifyToken, isAdmin, deleteEvent);

// Event registration (Student)
router.post("/:id/register", verifyToken, registerEvent);
router.post("/:id/unregister", verifyToken, unregisterEvent);

module.exports = router;
