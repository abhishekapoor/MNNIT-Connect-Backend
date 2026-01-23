const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");

// Get all lost & found items
router.get("/", async (req, res) => {
  try {
    res.json({ message: "Get all lost & found items", items: [] });
  } catch (error) {
    res.status(500).json({ message: "Error fetching items", error: error.message });
  }
});

// Create lost & found item (protected)
router.post("/", verifyToken, async (req, res) => {
  try {
    res.status(201).json({ message: "Item posted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error posting item", error: error.message });
  }
});

module.exports = router;