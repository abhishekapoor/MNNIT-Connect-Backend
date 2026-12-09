const Event = require("../models/event");
const User = require("../models/user");
const Club = require("../models/club");

// GET all events
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("createdBy", "name email")
      .populate("club", "name domain")
      .populate("registeredUsers", "name email regNo")
      .sort({ eventDate: 1 });
    
    res.json({
      success: true,
      events: events,
      total: events.length
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
};

// GET single event
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("club", "name domain")
      .populate("registeredUsers", "name email regNo branch");

    if (!event) {
      return res.status(404).json({ 
        success: false,
        message: "Event not found" 
      });
    }

    res.json({
      success: true,
      event: event,
      registeredCount: event.registeredUsers.length
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
};

// ADD event (Admin / Club Admin)
exports.addEvent = async (req, res) => {
  try {
    const { title, category, venue, eventDate, eventTime, description, club } = req.body;
    
    if (!title || !category || !venue || !eventDate) {
      return res.status(400).json({ 
        success: false,
        message: "Title, category, venue, and date are required" 
      });
    }

    const event = new Event({
      title,
      category,
      venue,
      eventDate,
      eventTime,
      description,
      club: club || null,
      createdBy: req.user.id,
      status: "UPCOMING"
    });

    await event.save();
    await event.populate("createdBy", "name email");
    await event.populate("club", "name domain");

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      event: event
    });
  } catch (err) {
    res.status(400).json({ 
      success: false,
      message: err.message 
    });
  }
};

// Helper to check if user can manage an event
const canManageEvent = async (event, user) => {
  if (user.role === "ADMIN") return true;
  if (event.createdBy?.toString() === user.id) return true;
  if (event.club) {
    const club = await Club.findById(event.club).select("clubAdmin");
    if (club?.clubAdmin?.toString() === user.id) return true;
  }
  return false;
};

// UPDATE event
exports.updateEvent = async (req, res) => {
  try {
    const existing = await Event.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    if (!(await canManageEvent(existing, req.user))) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this event"
      });
    }

    const allowedFields = [
      "title",
      "category",
      "venue",
      "eventDate",
      "eventTime",
      "description",
      "maxAttendees",
      "status",
      "imageUrl"
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const event = await Event.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate("createdBy", "name email").populate("club", "name domain");

    res.json({
      success: true,
      message: "Event updated successfully",
      event: event
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// DELETE event (Admin or event creator / club admin)
exports.deleteEvent = async (req, res) => {
  try {
    const existing = await Event.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    if (!(await canManageEvent(existing, req.user))) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this event"
      });
    }

    await Event.findByIdAndDelete(req.params.id);
    await User.updateMany(
      { registeredEvents: req.params.id },
      { $pull: { registeredEvents: req.params.id } }
    );

    res.json({
      success: true,
      message: "Event deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// Register for event
exports.registerEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    const userId = req.user.id;

    if (!event) {
      return res.status(404).json({ 
        success: false,
        message: "Event not found" 
      });
    }

    if (event.registeredUsers.some(u => u.toString() === userId)) {
      return res.status(400).json({ 
        success: false,
        message: "Already registered for this event" 
      });
    }

    if (event.registeredUsers.length >= event.maxAttendees) {
      return res.status(400).json({ 
        success: false,
        message: "Event is full" 
      });
    }

    event.registeredUsers.push(userId);
    await event.save();

    // Add event to user's registeredEvents
    await User.findByIdAndUpdate(userId, {
      $addToSet: { registeredEvents: req.params.id }
    });

    res.json({
      success: true,
      message: "Successfully registered for event",
      registeredCount: event.registeredUsers.length
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
};

// Unregister from event
exports.unregisterEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    const userId = req.user.id;

    if (!event) {
      return res.status(404).json({ 
        success: false,
        message: "Event not found" 
      });
    }

    event.registeredUsers = event.registeredUsers.filter(u => u.toString() !== userId);
    await event.save();

    // Remove event from user's registeredEvents
    await User.findByIdAndUpdate(userId, {
      $pull: { registeredEvents: req.params.id }
    });

    res.json({
      success: true,
      message: "Successfully unregistered from event",
      registeredCount: event.registeredUsers.length
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
};

// Get upcoming events (for dashboard)
exports.getUpcomingEvents = async (req, res) => {
  try {
    const now = new Date();
    const events = await Event.find({ 
      eventDate: { $gte: now }
    })
      .populate("club", "name domain")
      .sort({ eventDate: 1 })
      .limit(10);

    res.json({
      success: true,
      events: events,
      total: events.length
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
};
