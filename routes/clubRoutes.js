const express = require("express");
const router = express.Router();
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const Club = require("../models/club");

// Get all clubs
router.get("/", async (req, res) => {
  try {
    const clubs = await Club.find().populate("createdBy", "name email");
    res.json({ 
      message: "Clubs fetched successfully",
      clubs 
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching clubs", error: error.message });
  }
});

// Get single club by ID
router.get("/:id", async (req, res) => {
  try {
    const club = await Club.findById(req.params.id).populate("createdBy", "name email");
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }
    res.json({ 
      message: "Club fetched successfully",
      club 
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching club", error: error.message });
  }
});

// Create club (protected - admin only)
router.post("/", verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, domain, description, achievements, contactEmail, socialLinks } = req.body;

    if (!name || !domain) {
      return res.status(400).json({ message: "Name and domain are required" });
    }

    const clubExists = await Club.findOne({ name });
    if (clubExists) {
      return res.status(400).json({ message: "Club already exists" });
    }

    const newClub = await Club.create({
      name,
      domain,
      description,
      achievements,
      contactEmail,
      socialLinks,
      createdBy: req.user.id
    });

    res.status(201).json({ 
      message: "Club created successfully",
      club: newClub 
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating club", error: error.message });
  }
});

// Update club (protected - admin only)
router.put("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, domain, description, achievements, contactEmail, socialLinks } = req.body;

    const club = await Club.findById(req.params.id);
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }

    if (name && name !== club.name) {
      const exists = await Club.findOne({ name });
      if (exists) {
        return res.status(400).json({ message: "Club name already exists" });
      }
    }

    const updatedClub = await Club.findByIdAndUpdate(
      req.params.id,
      { name, domain, description, achievements, contactEmail, socialLinks },
      { new: true }
    );

    res.json({ 
      message: "Club updated successfully",
      club: updatedClub 
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating club", error: error.message });
  }
});

// Delete club (protected - admin only)
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const club = await Club.findByIdAndDelete(req.params.id);
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }

    res.json({ 
      message: "Club deleted successfully",
      club 
    });
  } catch (error) {
    res.status(500).json({ message: "Error deleting club", error: error.message });
  }
});

module.exports = router;