const mongoose = require("mongoose");

const lostFoundSchema = new mongoose.Schema({
  item: String,
  description: String,
  location: String,
  status: {
    type: String,
    enum: ["LOST", "FOUND"]
  },
  imageUrl: String,
  contact: String,
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

module.exports = mongoose.model("LostFound", lostFoundSchema);
