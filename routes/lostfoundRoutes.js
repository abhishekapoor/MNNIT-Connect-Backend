const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");
const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  markClaimed
} = require("../controllers/lostfoundController");

// Get all lost & found items
router.get("/", getItems);

// Get single item
router.get("/:id", getItemById);

// Create lost & found item (protected)
router.post("/", verifyToken, createItem);

// Update item (protected)
router.put("/:id", verifyToken, updateItem);

// Delete item (protected)
router.delete("/:id", verifyToken, deleteItem);

// Mark as claimed
router.post("/:id/claimed", verifyToken, markClaimed);

module.exports = router;