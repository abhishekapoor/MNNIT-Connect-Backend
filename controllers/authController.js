const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// POST /api/auth/signup
exports.signup = async (req, res) => {
  try {
    const { name, email, regNo, course, branch, semester, section, password } = req.body;

    if (!name || !email || !regNo || !course || !branch || !password) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedRegNo = regNo.trim().toUpperCase();

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { regNo: normalizedRegNo }],
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Account with this email or registration number already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      regNo: normalizedRegNo,
      course,
      branch,
      semester: Number(semester) || 1,
      section: course === "B.Tech" ? section : "A",
      password: hashedPassword,
      role: "STUDENT", // Always force STUDENT on public signup
    });

    res.status(201).json({
      message: "Account created successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error during signup", error: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).populate(
      "managedClub",
      "name"
    );

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (user.isActive === false) {
      return res.status(403).json({ message: "Account suspended. Contact admin." });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      role: user.role,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        regNo: user.regNo,
        course: user.course,
        branch: user.branch,
        semester: user.semester,
        section: user.section,
        role: user.role,
        managedClub: user.managedClub || null,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error during login", error: err.message });
  }
};

// POST /api/auth/forget-password
exports.forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.trim().toLowerCase() });

    if (!user) {
      return res.status(404).json({ message: "No account found with that email" });
    }

    // Hook up Nodemailer / reset token generation here later
    res.json({ message: "Password reset instructions sent to your email" });
  } catch (err) {
    res.status(500).json({ message: "Failed to process request" });
  }
};
