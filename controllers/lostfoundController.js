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

    const lostItem = new LostFound({
      item,
      description,
      location,
      status: status.toUpperCase(),
      contact: contact || req.user.email,
      imageUrl: imageUrl || null,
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
    const item = await LostFound.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("postedBy", "name email phoneNumber");

    if (!item) {
      return res.status(404).json({ 
        success: false,
        message: "Item not found" 
      });
    }

    res.json({
      success: true,
      message: "Item updated successfully",
      item: item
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
    const item = await LostFound.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({ 
        success: false,
        message: "Item not found" 
      });
    }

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
    const item = await LostFound.findByIdAndUpdate(
      req.params.id,
      { status: "CLAIMED" },
      { new: true }
    ).populate("postedBy", "name email phoneNumber");

    if (!item) {
      return res.status(404).json({ 
        success: false,
        message: "Item not found" 
      });
    }

    res.json({
      success: true,
      message: "Item marked as claimed",
      item: item
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: err.message 
    });
  }
};
