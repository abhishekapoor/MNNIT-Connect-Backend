const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Connect to MongoDB
connectDB();

// Middlewares - CORS must be first
const allowedOrigins = [
  "http://localhost:3001",
  "http://127.0.0.1:3001",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
  process.env.CORS_ORIGIN
].filter(Boolean);

const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
  optionsSuccessStatus: 200,
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  allowedHeaders: "Content-Type,Authorization"
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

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
app.use("/api/admin" , require("./routes/adminRoutes"));

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
