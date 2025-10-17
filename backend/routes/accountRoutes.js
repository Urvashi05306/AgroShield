// routes/accountRoutes.js
const express = require("express");
const router = express.Router();

// GET /api/account/profile
router.get("/account/profile", (req, res) => {
  const userProfile = {
    id: 1,
    name: "Ramesh Kumar",
    email: "farmer1@example.com",
    profileImage: "https://placekitten.com/200/200",
    phone: "+91 9876543210",
    location: "Punjab, India",
    farmSize: "5 acres",
    joinDate: "2023-05-15"
  };

  res.json({ userProfile });
});

// GET /api/account/subscription
router.get("/account/subscription", (req, res) => {
  const subscription = {
    plan: "Premium",
    status: "Active",
    validUntil: "2024-12-31",
    price: "₹499/month",
    features: [
      "Unlimited Crop Recommendations",
      "Priority Support",
      "Advanced Analytics",
      "Weather Alerts"
    ]
  };

  res.json({ subscription });
});

// GET /api/account/recommendation-history
router.get("/account/recommendation-history", (req, res) => {
  const recommendations = [
    {
      id: 1,
      crop: "Wheat",
      date: "2024-01-15",
      recommendation: "Increase irrigation frequency due to dry weather",
      status: "Applied"
    },
    {
      id: 2,
      crop: "Rice",
      date: "2024-01-10",
      recommendation: "Apply nitrogen fertilizer this week",
      status: "Pending"
    },
    {
      id: 3,
      crop: "Cotton",
      date: "2024-01-05",
      recommendation: "Monitor for pest infestation",
      status: "Applied"
    }
  ];

  res.json({ recommendations });
});

// POST /api/account/update-profile
router.post("/account/update-profile", (req, res) => {
  const { name, email, phone, location } = req.body;
  
  // Simulate update
  const updatedProfile = {
    id: 1,
    name: name || "Ramesh Kumar",
    email: email || "farmer1@example.com",
    phone: phone || "+91 9876543210",
    location: location || "Punjab, India",
    updatedAt: new Date().toISOString()
  };

  res.json({ 
    success: true, 
    message: "Profile updated successfully",
    userProfile: updatedProfile 
  });
});

// POST /api/account/change-password
router.post("/account/change-password", (req, res) => {
  const { currentPassword, newPassword } = req.body;
  
  if (currentPassword === "wrongpassword") {
    return res.status(400).json({
      success: false,
      error: "Current password is incorrect"
    });
  }

  res.json({
    success: true,
    message: "Password changed successfully"
  });
});

// GET /api/account/notification-settings
router.get("/account/notification-settings", (req, res) => {
  const settings = {
    emailNotifications: true,
    pushNotifications: true,
    smsAlerts: false,
    weatherAlerts: true,
    priceAlerts: true,
    cropTips: true
  };

  res.json({ settings });
});

module.exports = router;