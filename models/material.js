const mongoose = require("mongoose");

const studyMaterialSchema = new mongoose.Schema(
  {
    branch: { type: String, required: true },     // CSE, ECE, etc.
    semester: { type: Number, required: true },   // 1–8
    subject: { type: String, required: true },
    type: {
      type: String,
      enum: ["NOTES", "PPT", "PYQ", "LINK"],
      required: true
    },
    title: { type: String, required: true },
    fileUrl: { type: String, required: true },   // PDF/link
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("StudyMaterial", studyMaterialSchema);
