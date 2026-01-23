const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const { verifyToken } = require("../middleware/authMiddleware");

// SIGN UP
router.post("/signup", async (req, res) => {
  try {
    console.log("Signup request received:", req.body);
    const {
      name,
      email,
      regNo,
      password,
      role,
      course,
      branch
    } = req.body;

    // Validate required fields
    if (!name || !email || !regNo || !password || !course || !branch) {
      console.log("Missing required fields");
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Email domain validation (commented for testing)
    // const mnnitEmailRegex = /^[a-zA-Z0-9._%+-]+@mnnit\.ac\.in$/;
    // if (!mnnitEmailRegex.test(email)) {
    //   return res.status(400).json({
    //     message: "Invalid MNNIT email address"
    //   });
    // }

    // Check existing user
    const userExists = await User.findOne({
      $or: [{ email }, { regNo }]
    });

    if (userExists) {
      return res.status(400).json({
        message: "User with this email or registration number already exists"
      });
    }

    // Create user
    // Hash password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name,
      email,
      regNo,
      password: hashedPassword,
      role: role || "STUDENT",
      course,
      branch
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({
      message: "Signup failed",
      error: error.message
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Compare passwords using bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "Login failed",
      error: error.message
    });
  }
});

// GET USER PROFILE
router.get("/profile", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "Profile retrieved successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        regNo: user.regNo,
        course: user.course,
        branch: user.branch,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Profile fetch error:", error);
    res.status(500).json({
      message: "Failed to fetch profile",
      error: error.message
    });
  }
});

module.exports = router;
