// routes/irrigationRoutes.js
const express = require("express");
const router = express.Router();

// GET /api/irrigation/schedule
router.get("/irrigation/schedule", (req, res) => {
  const upcomingIrrigation = [
    {
      id: "field_1",
      name: "Field 1: Corn",
      time: "Today, 5:00 PM",
      duration: "20min",
      status: "upcoming"
    },
    {
      id: "field_2",
      name: "Field 2: Wheat", 
      time: "Today, 6:30 PM",
      duration: "15min",
      status: "upcoming"
    },
    {
      id: "field_3",
      name: "Field 3: Sorghum",
      time: "July 21st tomorrow, 6:00 PM",
      duration: "25min",
      status: "upcoming"
    }
  ];

  res.json({ upcomingIrrigation });
});

// GET /api/irrigation/moisture-levels
router.get("/irrigation/moisture-levels", (req, res) => {
  const moistureLevels = [
    {
      id: "field_1",
      name: "Field 1: Corn",
      currentLevel: 75,
      trend: "+5%",
      trendType: "positive",
      chartData: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            data: [75, 78, 72, 76, 70, 74, 75]
          }
        ]
      }
    },
    {
      id: "field_2",
      name: "Field 2: Wheat",
      currentLevel: 60,
      trend: "-2%",
      trendType: "negative",
      chartData: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            data: [60, 63, 58, 62, 57, 59, 60]
          }
        ]
      }
    },
    {
      id: "field_3",
      name: "Field 3: Sorghum",
      currentLevel: 80,
      trend: "+8%",
      trendType: "positive",
      chartData: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            data: [80, 82, 78, 81, 76, 79, 80]
          }
        ]
      }
    }
  ];

  res.json({ moistureLevels });
});

module.exports = router;