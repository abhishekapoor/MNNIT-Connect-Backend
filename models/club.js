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
      type: String,
      default: ""
    },
    achievements: {
      type: String,
      default: ""
    },
    contactEmail: {
      type: String
    },
    contactPhone: {
      type: String
    },
    socialLinks: {
      website: String,
      instagram: String,
      linkedin: String,
      facebook: String
    },
    location: {
      type: String
    },
    clubAdmin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Club", clubSchema);
