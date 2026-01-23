const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    regNo: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["STUDENT", "CLUB_ADMIN", "ADMIN"],
      default: "STUDENT"
    },
    course: {
      type: String,
      required: true
    },
    branch: {
      type: String,
      required: true
    },
    phoneNumber: {
      type: String
    },
    profileImage: {
      type: String,
      default: null
    },
    bio: {
      type: String,
      default: ""
    },
    joinedClubs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Club"
      }
    ],
    registeredEvents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event"
      }
    ],
    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
