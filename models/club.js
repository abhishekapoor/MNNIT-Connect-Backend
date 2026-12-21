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
      enum: ["TECHNICAL", "CULTURAL", "SPORTS", "SOCIAL", "LITERARY"],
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
    isRecruiting: { 
      type: Boolean, default: false 
    },
    location: {
      type: String
    },
    clubAdmin: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }],
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Club", clubSchema);
