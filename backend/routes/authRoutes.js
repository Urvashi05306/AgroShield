const express = require("express");
const router = express.Router();
let users = require("../data/user"); // dummy users array

// LOGIN → send OTP only if email exists
router.post("/login-send-otp", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: "Email required" });

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.json({ success: false, message: "Email not registered. Please sign up." });
  }

  return res.json({ success: true, message: `OTP sent to ${email}`, otp: "123456" });
});

// SIGNUP → send OTP only if email does NOT exist
router.post("/signup-send-otp", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: "Email required" });

  const user = users.find(u => u.email === email);
  if (user) {
    return res.json({ success: false, message: "Email already registered. Please login." });
  }

  return res.json({ success: true, message: `OTP sent to ${email}`, otp: "123456" });
});

// VERIFY OTP (same for login/signup)
router.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (otp === "123456") {
    return res.json({ success: true, message: "OTP verified", email });
  }
  return res.json({ success: false, message: "Invalid OTP" });
});

// FINAL SIGNUP (after OTP success)
router.post("/signup", (req, res) => {
  const { email, name } = req.body;

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.json({ success: false, message: "User already exists" });
  }

  const newUser = { id: users.length + 1, email, name: name || "New Farmer" };
  users.push(newUser);

  return res.json({ success: true, message: "User registered successfully", user: newUser });
});

module.exports = router;
