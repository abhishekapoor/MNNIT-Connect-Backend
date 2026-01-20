const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ["FEST", "ACADEMIC", "WORKSHOP"],
      required: true
    },
    venue: { type: String, required: true },
    eventDate: {
      type: Date,
      required: true
    },
    description: String,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

// 🔥 TTL Index – auto delete after eventDate
eventSchema.index(
  { eventDate: 1 },
  { expireAfterSeconds: 0 }
);

module.exports = mongoose.model("Event", eventSchema);
