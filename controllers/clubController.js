const Club = require("../models/club");
const User = require("../models/user");
const Event = require("../models/event");

// Get all clubs with populated data
exports.getClubs = async (req, res) => {
  try {
    const clubs = await Club.find()
      .populate("clubAdmin", "name email phoneNumber")
      .populate("members", "name email regNo")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      clubs: clubs,
      total: clubs.length
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// Get single club with all details
exports.getClubById = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id)
      .populate("clubAdmin", "name email phoneNumber")
      .populate("members", "name email regNo branch course");

    if (!club) {
      return res.status(404).json({
        success: false,
        message: "Club not found"
      });
    }

    // Get club events
    const events = await Event.find({ club: req.params.id });

    res.json({
      success: true,
      club: club,
      events: events,
      memberCount: club.members.length
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// Create club (Admin only)
exports.createClub = async (req, res) => {
  try {
    const { name, domain, description, clubAdmin, contactEmail, contactPhone } = req.body;

    if (!name || !domain) {
      return res.status(400).json({
        success: false,
        message: "Name and domain are required"
      });
    }

    const club = new Club({
      name,
      domain,
      description,
      contactEmail,
      contactPhone,
      clubAdmin: clubAdmin || req.user.id,
      createdBy: req.user.id
    });

    await club.save();
    await club.populate("clubAdmin", "name email");

    res.status(201).json({
      success: true,
      message: "Club created successfully",
      club: club
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// Update club (Admin or owning Club Admin)
exports.updateClub = async (req, res) => {
  try {
    const existingClub = await Club.findById(req.params.id);
    if (!existingClub) {
      return res.status(404).json({
        success: false,
        message: "Club not found"
      });
    }

    if (
      req.user.role !== "ADMIN" &&
      existingClub.clubAdmin?.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this club"
      });
    }

    const allowedFields = [
      "name",
      "domain",
      "description",
      "achievements",
      "contactEmail",
      "contactPhone",
      "socialLinks",
      "location"
    ];
    if (req.user.role === "ADMIN") {
      allowedFields.push("clubAdmin", "status");
    }

    const updates = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const club = await Club.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )
      .populate("clubAdmin", "name email phoneNumber")
      .populate("members", "name email regNo");

    res.json({
      success: true,
      message: "Club updated successfully",
      club: club
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// Delete club
exports.deleteClub = async (req, res) => {
  try {
    const club = await Club.findByIdAndDelete(req.params.id);

    if (!club) {
      return res.status(404).json({
        success: false,
        message: "Club not found"
      });
    }

    await User.updateMany(
      { joinedClubs: req.params.id },
      { $pull: { joinedClubs: req.params.id } }
    );

    res.json({
      success: true,
      message: "Club deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// Join club (Student)
exports.joinClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    const userId = req.user.id;

    if (!club) {
      return res.status(404).json({
        success: false,
        message: "Club not found"
      });
    }

    if (club.members.some(m => m.toString() === userId)) {
      return res.status(400).json({
        success: false,
        message: "Already a member of this club"
      });
    }

    club.members.push(userId);
    await club.save();

    // Add club to user's joinedClubs
    await User.findByIdAndUpdate(userId, {
      $addToSet: { joinedClubs: req.params.id }
    });

    res.json({
      success: true,
      message: "Successfully joined club",
      memberCount: club.members.length
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// Leave club (Student)
exports.leaveClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    const userId = req.user.id;

    if (!club) {
      return res.status(404).json({
        success: false,
        message: "Club not found"
      });
    }

    club.members = club.members.filter(m => m.toString() !== userId);
    await club.save();

    // Remove club from user's joinedClubs
    await User.findByIdAndUpdate(userId, {
      $pull: { joinedClubs: req.params.id }
    });

    res.json({
      success: true,
      message: "Successfully left club",
      memberCount: club.members.length
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// Get club members
exports.getClubMembers = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id)
      .populate("members", "name email regNo branch course");

    if (!club) {
      return res.status(404).json({
        success: false,
        message: "Club not found"
      });
    }

    res.json({
      success: true,
      members: club.members,
      totalMembers: club.members.length
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// Get club admin dashboard data
exports.getClubAdminDashboard = async (req, res) => {
  try {
    const clubId = req.params.id;
    const club = await Club.findById(clubId)
      .populate("clubAdmin", "name email phoneNumber")
      .populate("members", "name email regNo");

    if (!club) {
      return res.status(404).json({
        success: false,
        message: "Club not found"
      });
    }

    if (
      req.user.role !== "ADMIN" &&
      club.clubAdmin?._id?.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });
    }

    const events = await Event.find({ club: clubId }).sort({ eventDate: -1 });

    res.json({
      success: true,
      club: club,
      events: events,
      stats: {
        totalMembers: club.members.length,
        totalEvents: events.length,
        upcomingEvents: events.filter(e => new Date(e.eventDate) > new Date()).length
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
