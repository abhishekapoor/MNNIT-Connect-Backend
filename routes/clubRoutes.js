const express = require("express");
const router = express.Router();
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// Get all clubs
router.get("/", async (req, res) => {
  try {
    res.json({ message: "Get all clubs", clubs: [] });
  } catch (error) {
    res.status(500).json({ message: "Error fetching clubs", error: error.message });
  }
});

// Create club (protected - admin only)
router.post("/", verifyToken, isAdmin, async (req, res) => {
  try {
    res.status(201).json({ message: "Club created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error creating club", error: error.message });
  }
});

module.exports = router;