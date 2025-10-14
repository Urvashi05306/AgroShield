// routes/marketplaceRoutes.js

const express = require("express");
const router = express.Router();
const { featuredProduce, nearbyListings } = require("../data/marketplace");

// GET /api/marketplace
router.get("/api/marketplace", (req, res) => {
  res.json({
    featuredProduce,
    nearbyListings,
  });
});

module.exports = router;
