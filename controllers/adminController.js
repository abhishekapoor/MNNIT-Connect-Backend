const User = require("../models/user");

// Escape special regex characters in user search input
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// GET /api/admin/users?search=
exports.getAllUsers = async (req, res) => {
  try {
    const search = (req.query.search || "").trim();
    const filter = {};

    if (search) {
      const safePattern = new RegExp(escapeRegex(search), "i");
      filter.$or = [
        { name: safePattern },
        { regNo: safePattern },
        { email: safePattern },
      ];
    }

    const users = await User.find(filter)
      .select("-password")
      .sort({ role: 1, course: 1, semester: 1, name: 1 });

    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users", error: err.message });
  }
};