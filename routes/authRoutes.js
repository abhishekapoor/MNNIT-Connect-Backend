const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/user");

// SIGN UP
router.post("/signup", async (req, res) => {
  try {
    const {
      name,
      email,
      regNo,
      password,
      role,
      course,
      branch
    } = req.body;

    // Email domain validation
    const mnnitEmailRegex = /^[a-zA-Z0-9._%+-]+@mnnit\.ac\.in$/;
    if (!mnnitEmailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid MNNIT email address"
      });
    }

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
    await User.create({
      name,
      email,
      regNo,
      password,
      role: role || "STUDENT",
      course,
      branch
    });

    res.status(201).json({
      message: "User registered successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Signup failed",
      error: error.message
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token, role: user.role });
});

module.exports = router;
