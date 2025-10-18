const express = require("express");
const router = express.Router();
const { featuredProduce, nearbyListings } = require("../data/marketplace");

router.get("/api/marketplace", (req, res) => {
  res.json({ featuredProduce, nearbyListings });
});

router.get("/api/marketplace/filters", (req, res) => {
  res.json({
    categories: ["Fruits", "Vegetables", "Leafy Greens"],
    locations: ["Mumbai", "Pune", "Delhi", "Bangalore"],
    prices: ["Low to High", "High to Low"],
  });
});

router.get("/api/marketplace/search", (req, res) => {
  const query = (req.query.q || "").toLowerCase();
  const results = [...featuredProduce, ...nearbyListings].filter(
    item =>
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
  );
  res.json({ results });
});

module.exports = router;
