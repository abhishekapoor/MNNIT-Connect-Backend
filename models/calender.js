const mongoose = require("mongoose");

const calendarSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ["HOLIDAY", "EXAM", "EVENT", "DEADLINE"],
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    description: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Calendar", calendarSchema);
