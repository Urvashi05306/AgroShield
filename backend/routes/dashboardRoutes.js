const express = require("express");
const router = express.Router();
let users = require("../data/user"); 

router.get("/api/user", (req, res) => {
  const { email } = req.query; 
  if (!email) return res.status(400).json({ success: false, message: "Email required" });

  const user = users.find(u => u.email === email);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });

  return res.json({ success: true, name: user.name, email: user.email });
});

router.get("/api/iot-sensors", (req, res) => {
  const data = {
    temperature: 28,
    humidity: 65,
    soilMoisture: 20,
    lightIntensity: 800
  };
  res.json({ success: true, data });
});

router.get("/api/weather", (req, res) => {
  const forecast = [
    { day: "Monday", temp: "28°C", condition: "Sunny" },
    { day: "Tuesday", temp: "26°C", condition: "Cloudy" },
    { day: "Wednesday", temp: "27°C", condition: "Rainy" }
  ];
  res.json({ success: true, forecast });
});

router.get("/api/alerts", (req, res) => {
  const alerts = [
    { type: "Soil Moisture", message: "Soil moisture critically low. Irrigation recommended." },
    { type: "Temperature", message: "High temperature expected tomorrow." }
  ];
  res.json({ success: true, alerts });
});

module.exports = router;
