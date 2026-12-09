const LostFound = require("../models/lostfound");

// GET all lost & found items
exports.getItems = async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = {};

    if (status) {
      query.status = status.toUpperCase();
    }

    if (search) {
      query.$or = [
        { item: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    const items = await LostFound.find(query)
      .populate("postedBy", "name email regNo phoneNumber")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      items: items,
      total: items.length
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// GET single item
exports.getItemById = async (req, res) => {
  try {
    const item = await LostFound.findById(req.params.id)
      .populate("postedBy", "name email regNo phoneNumber");

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    res.json({
      success: true,
      item: item
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// CREATE item
exports.createItem = async (req, res) => {
  try {
    const { item, description, location, status, contact, imageUrl } = req.body;

    if (!item || !status || !location) {
      return res.status(400).json({
        success: false,
        message: "Item name, status, and location are required"
      });
    }

    const normalizedStatus = String(status).toUpperCase();
    if (!["LOST", "FOUND", "CLAIMED"].includes(normalizedStatus)) {
      return res.status(400).json({
        success: false,
        message: "Status must be LOST, FOUND, or CLAIMED"
      });
    }

    const lostItem = new LostFound({
      item,
      description,
      location,
      status: normalizedStatus,
      contact: contact || req.user.email,
      imageUrl: imageUrl || req.file?.path || null,
      postedBy: req.user.id
    });

    await lostItem.save();
    await lostItem.populate("postedBy", "name email phoneNumber regNo");

    res.status(201).json({
      success: true,
      message: "Item posted successfully",
      item: lostItem
    });
  } catch (err) {
    console.error("Error creating lost item:", err);
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// UPDATE item
exports.updateItem = async (req, res) => {
  try {
    const existing = await LostFound.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    if (
      existing.postedBy?.toString() !== req.user.id &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this item"
      });
    }

    const allowedUpdates = ["item", "description", "location", "status", "contact", "imageUrl"];
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        existing[key] = key === "status" ? String(req.body[key]).toUpperCase() : req.body[key];
      }
    }

    await existing.save();
    await existing.populate("postedBy", "name email phoneNumber");

    res.json({
      success: true,
      message: "Item updated successfully",
      item: existing
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// DELETE item
exports.deleteItem = async (req, res) => {
  try {
    const existing = await LostFound.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    if (
      existing.postedBy?.toString() !== req.user.id &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this item"
      });
    }

    await LostFound.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Item deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// Mark as claimed
exports.markClaimed = async (req, res) => {
  try {
    const existing = await LostFound.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    if (
      existing.postedBy?.toString() !== req.user.id &&
      req.user.role !== "ADMIN"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to mark this item as claimed"
      });
    }

    existing.status = "CLAIMED";
    await existing.save();
    await existing.populate("postedBy", "name email phoneNumber");

    res.json({
      success: true,
      message: "Item marked as claimed",
      item: existing
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
