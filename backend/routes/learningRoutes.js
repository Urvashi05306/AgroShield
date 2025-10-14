// routes/learningRoutes.js
const express = require("express");
const router = express.Router();

// GET /api/learning/featured
router.get("/learning/featured", (req, res) => {
  const featuredVideos = [
    {
      id: "featured_1",
      title: "Sustainable Farming Practices",
      description: "Learn how to farm sustainably",
      thumbnail: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854"
    },
    {
      id: "featured_2", 
      title: "Pest and Disease Control",
      description: "Protect your crops effectively",
      thumbnail: "https://images.unsplash.com/photo-1574943320219-553eb213f72d"
    }
  ];

  res.json({ featuredVideos });
});

// GET /api/learning/categories
router.get("/learning/categories", (req, res) => {
  const categories = [
    {
      id: "category_1",
      name: "Crop Management",
      icon: "Leaf",
      iconColor: "#16A34A",
      bgColor: "#dcfce7"
    },
    {
      id: "category_2",
      name: "Pest Control", 
      icon: "Bug",
      iconColor: "#DC2626",
      bgColor: "#fee2e2"
    },
    {
      id: "category_3",
      name: "Irrigation",
      icon: "Droplet", 
      iconColor: "#2563EB",
      bgColor: "#dbeafe"
    },
    {
      id: "category_4",
      name: "Market Trends",
      icon: "TrendingUp",
      iconColor: "#7C3AED", 
      bgColor: "#f3e8ff"
    }
  ];

  res.json({ categories });
});

module.exports = router;