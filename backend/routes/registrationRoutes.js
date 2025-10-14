const express = require("express");
const router = express.Router();
const registrations = require("../data/registrations");

// POST /api/register
router.post("/api/register", (req, res) => {
  const {
    fullName,
    emailId,
    mobileNumber,
    state,
    post,
    villageName,
    mostRainfallMonth,
    averageTemperature,
    cropsCultivated,
    languagesKnown,
  } = req.body;

  if (!fullName || !emailId) {
    return res.json({ success: false, message: "Full Name and Email are required" });
  }

  // Check if email already exists
  const exists = registrations.find(r => r.emailId === emailId);
  if (exists) {
    return res.json({ success: false, message: "Email already registered" });
  }

  const newReg = {
    id: registrations.length + 1,
    fullName,
    emailId,
    mobileNumber,
    state,
    post,
    villageName,
    mostRainfallMonth,
    averageTemperature,
    cropsCultivated,
    languagesKnown,
  };

  registrations.push(newReg);

  res.json({ success: true, message: "Registration successful", data: newReg });
});

// GET /api/registrations
router.get("/api/registrations", (req, res) => {
  res.json({ success: true, data: registrations });
});

module.exports = router;
