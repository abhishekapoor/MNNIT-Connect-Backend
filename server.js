const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Connect to MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("MNNIT Connect Backend is running");
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/event", require("./routes/eventRoutes"));
// app.use("/api/academic", require("./routes/academicRoutes"));
// app.use("/api/material", require("./routes/materialRoutes"));
// app.use("/api/lostfound", require("./routes/lostFoundRoutes"));
// app.use("/api/club", require("./routes/clubRoutes"));
// app.use("/api/timetable", require("./routes/timetableRoutes"));

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
