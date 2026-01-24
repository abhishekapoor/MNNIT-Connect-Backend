const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Connect to MongoDB
connectDB();

// Middlewares - CORS must be first
const corsOptions = {
  origin: ["http://localhost:3001", "http://127.0.0.1:3001"],
  credentials: true,
  optionsSuccessStatus: 200,
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  allowedHeaders: "Content-Type,Authorization"
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Test route
app.get("/", (req, res) => {
  res.send("MNNIT Connect Backend is running");
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/event", require("./routes/eventRoutes"));
app.use("/api/academic", require("./routes/academicRoutes"));
app.use("/api/material", require("./routes/materialRoutes"));
app.use("/api/lostfound", require("./routes/lostfoundRoutes"));
app.use("/api/club", require("./routes/clubRoutes"));
app.use("/api/timetable", require("./routes/timetableRoutes"));

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
