const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
<<<<<<< HEAD
const Club = require("../models/club");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
=======
const { verifyToken } = require("../middleware/authMiddleware");
const { sendPasswordResetEmail } = require("../utils/emailService");
>>>>>>> MNNIT-Connect-Backend/main

// SIGN UP (Public signup is restricted to STUDENT role)
router.post("/signup", async (req, res) => {
  try {
    const {
      name,
      email,
      regNo,
      password,
      course,
      branch
    } = req.body;

    // Validate required fields
    if (!name || !email || !regNo || !password || !course || !branch) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check existing user
    const userExists = await User.findOne({
      $or: [{ email: normalizedEmail }, { regNo: regNo.trim() }]
    });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: userExists.email === normalizedEmail
          ? "Email already registered"
          : "Registration number already exists"
      });
    }

    // Hash password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      regNo: regNo.trim(),
      password: hashedPassword,
      role: "STUDENT",
      course: course.trim(),
      branch: branch.trim()
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error("Signup error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message || "Signup failed",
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

    const user = await User.findOne({ email: email.toLowerCase().trim() });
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

    // Generate JWT token with user's actual role from database
    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    let clubId = null;
    if (user.role === "CLUB_ADMIN") {
      const managedClub = await Club.findOne({ clubAdmin: user._id }).select("_id");
      clubId = managedClub?._id || null;
    }

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        regNo: user.regNo,
        course: user.course,
        branch: user.branch,
        phoneNumber: user.phoneNumber,
        bio: user.bio,
        profileImage: user.profileImage,
        clubId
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

// LOGOUT
router.post("/logout", (req, res) => {
  res.json({ success: true, message: "Logged out successfully" });
});

// GET USER PROFILE
router.get("/profile", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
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
        role: user.role,
        phoneNumber: user.phoneNumber,
<<<<<<< HEAD
        bio: user.bio,
        profileImage: user.profileImage,
        joinedClubs: user.joinedClubs,
        registeredEvents: user.registeredEvents
=======
        profileImage: user.profileImage,
        bio: user.bio
>>>>>>> MNNIT-Connect-Backend/main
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

<<<<<<< HEAD
// UPDATE USER PROFILE (supports both PUT /profile and PUT /profile/update)
const handleProfileUpdate = async (req, res) => {
  try {
    const allowedFields = ["name", "regNo", "course", "branch", "phoneNumber", "bio", "profileImage"];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = typeof req.body[field] === "string" ? req.body[field].trim() : req.body[field];
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      updates,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
=======
// UPDATE USER PROFILE
router.put("/profile", verifyToken, async (req, res) => {
  try {
    const { name, phone, bio, profileImage } = req.body;

    // Build update object with only provided fields
    const updateData = {};
    if (name) updateData.name = name;
    if (phone) updateData.phoneNumber = phone;
    if (bio) updateData.bio = bio;
    if (profileImage) updateData.profileImage = profileImage;

    // Use findByIdAndUpdate with new: true to return updated document
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
>>>>>>> MNNIT-Connect-Backend/main
    }

    res.json({
      success: true,
      message: "Profile updated successfully",
<<<<<<< HEAD
      name: updatedUser.name,
=======
>>>>>>> MNNIT-Connect-Backend/main
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        regNo: updatedUser.regNo,
        course: updatedUser.course,
        branch: updatedUser.branch,
        role: updatedUser.role,
        phoneNumber: updatedUser.phoneNumber,
<<<<<<< HEAD
        bio: updatedUser.bio,
        profileImage: updatedUser.profileImage
=======
        profileImage: updatedUser.profileImage,
        bio: updatedUser.bio
>>>>>>> MNNIT-Connect-Backend/main
      }
    });
  } catch (error) {
    console.error("Profile update error:", error);
<<<<<<< HEAD
    const message = error.code === 11000
      ? "Registration number already exists"
      : (error.message || "Failed to update profile");
    res.status(400).json({
      message,
      error: error.message
    });
  }
};

router.put("/profile", verifyToken, handleProfileUpdate);
router.put("/profile/update", verifyToken, handleProfileUpdate);

// GET ALL USERS (Admin only)
router.get("/users", verifyToken, isAdmin, async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json({
      success: true,
      users,
      total: users.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
=======
    res.status(500).json({
      success: false,
      message: "Failed to update profile",
>>>>>>> MNNIT-Connect-Backend/main
      error: error.message
    });
  }
});

// FORGET PASSWORD
router.post("/forget-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required"
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (user) {
      // Generate a short-lived reset token for email delivery integration.
      jwt.sign(
        { id: user._id, email: user.email, purpose: "password_reset" },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
      );
    }

<<<<<<< HEAD
    // Always return a generic response to prevent account enumeration and token leakage.
    res.json({
      message: "If an account with that email exists, password reset instructions have been sent."
    });
=======
    // Generate a reset token (valid for 1 hour)
    const resetToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    try {
      // Send email with reset link
      await sendPasswordResetEmail(email, resetToken);
      
      res.json({
        success: true,
        message: "Password reset link sent to your email"
      });
    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
      // Still return token for testing purposes but log the error
      res.json({
        success: true,
        message: "Password reset request processed. Check email or use the token below for testing.",
        resetToken: resetToken // For testing when email fails
      });
    }
>>>>>>> MNNIT-Connect-Backend/main
  } catch (error) {
    console.error("Forget password error:", error);
    res.status(500).json({
      message: "Failed to process forget password request",
      error: error.message
    });
  }
});

// RESET PASSWORD
router.post("/reset-password", async (req, res) => {
  try {
    const { resetToken, newPassword } = req.body;

    if (!resetToken || !newPassword) {
      return res.status(400).json({
        message: "Reset token and new password are required"
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long"
      });
    }

    // Verify the reset token
    const decoded = jwt.verify(resetToken, process.env.JWT_SECRET);
<<<<<<< HEAD
    if (decoded.purpose && decoded.purpose !== "password_reset") {
      return res.status(400).json({ message: "Invalid reset token" });
    }
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }
=======
>>>>>>> MNNIT-Connect-Backend/main

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password using findByIdAndUpdate for consistency
    const updatedUser = await User.findByIdAndUpdate(
      decoded.id,
      { password: hashedPassword },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      success: true,
      message: "Password reset successfully"
    });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(400).json({
      success: false,
      message: "Invalid or expired reset token",
      error: error.message
    });
  }
});

module.exports = router;
