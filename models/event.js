const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: true 
    },
    category: {
      type: String,
      enum: ["FEST", "ACADEMIC", "WORKSHOP", "SPORTS", "CULTURAL", "OTHER"],
      required: true
    },
    venue: { 
      type: String, 
      required: true 
    },
    eventDate: {
      type: Date,
      required: true
    },
    eventTime: {
      type: String,
      default: "10:00 AM"
    },
    description: {
      type: String,
      default: ""
    },
    registeredUsers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    maxAttendees: {
      type: Number,
      default: 500
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    club: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Club"
    },
    status: {
      type: String,
      enum: ["UPCOMING", "ONGOING", "COMPLETED"],
      default: "UPCOMING"
    },
    imageUrl: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
