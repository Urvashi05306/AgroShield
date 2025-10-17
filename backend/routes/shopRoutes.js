// routes/shopsRoutes.js
const express = require("express");
const router = express.Router();

// GET /api/shops/nearby - Get nearby shops based on location
router.get("/shops/nearby", (req, res) => {
  const { latitude, longitude, radius = 10 } = req.query; // radius in km

  // Mock data - replace with actual database query
  const shops = [
    {
      id: "1",
      name: "Green Field Agri Supplies",
      type: "Agricultural Supply",
      latitude: parseFloat(latitude) + 0.01,
      longitude: parseFloat(longitude) + 0.01,
      address: "123 Farm Road, Agricultural Zone",
      rating: 4.5,
      distance: 1.2,
      phone: "+91 9876543210",
      image: "https://images.unsplash.com/photo-1589923188651-268a35c0f5b6",
      products: ["Fertilizers", "Tools", "Seeds"],
      hours: "8:00 AM - 8:00 PM"
    }
    // Add more shops...
  ];

  res.json({ shops });
});

// GET /api/shops/search - Search shops by query
router.get("/shops/search", (req, res) => {
  const { q, category, latitude, longitude } = req.query;

  // Mock search implementation
  const results = shops.filter(shop => {
    const matchesQuery = !q || 
      shop.name.toLowerCase().includes(q.toLowerCase()) ||
      shop.type.toLowerCase().includes(q.toLowerCase()) ||
      shop.products.some(product => 
        product.toLowerCase().includes(q.toLowerCase())
      );
    
    const matchesCategory = !category || category === 'All' || shop.type === category;
    
    return matchesQuery && matchesCategory;
  });

  res.json({ results });
});

module.exports = router;