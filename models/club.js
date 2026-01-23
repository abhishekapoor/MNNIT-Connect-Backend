const mongoose = require("mongoose");

const clubSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    domain: {
      type: String,
      enum: ["TECHNICAL", "CULTURAL", "SPORTS"],
      required: true
    },
    description: {
      type: String
    },
    achievements: {
      type: String
    },
    contactEmail: {
      type: String
    },
    socialLinks: {
      website: String,
      instagram: String,
      linkedin: String
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Club", clubSchema);
