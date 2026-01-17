const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["STUDENT", "CLUB_ADMIN", "ADMIN"],
    default: "STUDENT"
  }
});

module.exports = mongoose.model("user", userSchema);
