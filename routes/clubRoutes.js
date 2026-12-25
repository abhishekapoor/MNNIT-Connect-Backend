const express = require("express");
const router = express.Router();
const { verifyToken, isAdmin} = require("../middleware/authMiddleware");
const { getClubs, getClubById, createClub, updateClub, deleteClub, getClubMembers } = require("../controllers/clubController");

// Get all clubs
router.get("/", getClubs);

// Get single club by ID
router.get("/:id", getClubById);

// Get club members
router.get("/:id/members", getClubMembers);

// // Get club admin dashboard
// router.get("/:id/admin/dashboard", verifyToken, getClubAdminDashboard);

// Create club (Admin only)
router.post("/", verifyToken, isAdmin, createClub);

// Update club (Admin or owning Club Admin)
router.put("/:id", verifyToken, isAdmin, updateClub);

// Delete club (Admin only)
router.delete("/:id", verifyToken, isAdmin, deleteClub);

module.exports = router;