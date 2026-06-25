const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { auth } = require("../middleware/auth");

const JWT_SECRET = process.env.JWT_SECRET || "rentnest_secret_key";

// Helper to generate token
const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: "30d" });
};

// @route   POST /api/users/register
// @desc    Register a new tenant or owner
// @access  Public
router.post("/register", async (req, res) => {
  const { name, email, phone, password, role } = req.body;
  try {
    let user = await User.findOne({ email: email.toLowerCase() });
    if (user) {
      return res.status(400).json({ message: "This email is already registered." });
    }

    user = new User({
      name,
      email: email.toLowerCase(),
      phone,
      password,
      role: role || "tenant",
      verified: true, // Defaulting to verified for ease of use in demo
    });

    await user.save();
    const token = generateToken(user._id);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        verified: user.verified,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error during registration." });
  }
});

// @route   POST /api/users/login
// @desc    Authenticate user and get token
// @access  Public
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: "Incorrect email or password." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect email or password." });
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        verified: user.verified,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error during login." });
  }
});

// @route   POST /api/users/forgot-password
// @desc    Simulate sending OTP for password reset
// @access  Public
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: "No account found with this email." });
    }

    // Generate simulated 6-digit OTP code to return to client (instead of sending email for this demo)
    const code = String(Math.floor(100000 + Math.random() * 900000));
    
    res.json({
      message: "Reset code generated.",
      code, // Return the code so frontend can show/verify it
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error generating reset code." });
  }
});

// @route   POST /api/users/reset-password
// @desc    Reset user password
// @access  Public
router.post("/reset-password", async (req, res) => {
  const { email, newPassword } = req.body;
  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    res.json({ message: "Password updated successfully." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error updating password." });
  }
});

// @route   GET /api/users/me
// @desc    Get current user profile
// @access  Private
router.get("/me", auth, async (req, res) => {
  try {
    res.json({
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      role: req.user.role,
      verified: req.user.verified,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error retrieving user data." });
  }
});

module.exports = router;
