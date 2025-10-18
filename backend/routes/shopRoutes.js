const express = require("express");
const router = express.Router();

const shops = [
  {
    id: "1",
    name: "Green Field Agri Supplies",
    type: "Agricultural Supply",
    latitude: 18.9434,
    longitude: 72.8296,
    address: "123 Farm Road, MRA Road, Mumbai",
    rating: 4.5,
    distance: 1.2,
    phone: "+91 9876543210",
    image: "https://images.unsplash.com/photo-1589923188651-268a35c0f5b6?w=400",
    products: ["Fertilizers", "Tools", "Seeds", "Equipment"],
    hours: "8:00 AM – 8:00 PM",
    description: "Your one-stop shop for all agricultural needs"
  },
  {
    id: "2",
    name: "Crop Care Fertilizers",
    type: "Fertilizer",
    latitude: 18.9470,
    longitude: 72.8335,
    address: "456 Crop Street, Charni Road, Mumbai",
    rating: 4.2,
    distance: 2.1,
    phone: "+91 9876543211",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400",
    products: ["Organic Fertilizers", "Chemical Fertilizers", "Soil Testing"],
    hours: "9:00 AM – 7:00 PM",
    description: "Specialized in fertilizers and soil nutrients"
  },
  {
    id: "3",
    name: "Farm Equipment Hub",
    type: "Equipment",
    latitude: 18.9512,
    longitude: 72.8299,
    address: "789 Tool Avenue, Grant Road, Mumbai",
    rating: 4.7,
    distance: 1.8,
    phone: "+91 9876543212",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400",
    products: ["Tractors", "Ploughs", "Irrigation Systems", "Tools"],
    hours: "8:30 AM – 8:30 PM",
    description: "Largest farm equipment dealer in the region"
  },
  {
    id: "4",
    name: "Seed Master",
    type: "Seeds",
    latitude: 18.9398,
    longitude: 72.8340,
    address: "321 Seed Plaza, Marine Lines, Mumbai",
    rating: 4.3,
    distance: 2.5,
    phone: "+91 9876543213",
    image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=400",
    products: ["Hybrid Seeds", "Organic Seeds", "Vegetable Seeds", "Crop Seeds"],
    hours: "8:00 AM – 7:00 PM",
    description: "Premium quality seeds for all crops"
  },
  {
    id: "5",
    name: "Pest Control Solutions",
    type: "Pesticides",
    latitude: 18.9489,
    longitude: 72.8265,
    address: "654 Protection Road, MRA Road, Mumbai",
    rating: 4.6,
    distance: 1.5,
    phone: "+91 9876543214",
    image: "https://images.unsplash.com/photo-1589923188651-268a35c0f5b6?w=400",
    products: ["Insecticides", "Pesticides", "Sprayers", "Protective Gear"],
    hours: "8:00 AM – 8:00 PM",
    description: "Complete pest management solutions"
  }
];


function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

router.get("/nearby", (req, res) => {
  try {
    const { latitude, longitude, radius = 10, category } = req.query;
    
    if (!latitude || !longitude) {
      return res.status(400).json({
        error: "Latitude and longitude are required parameters"
      });
    }

    const userLat = parseFloat(latitude);
    const userLng = parseFloat(longitude);
    const searchRadius = parseFloat(radius);

    let filteredShops = shops.map(shop => ({
      ...shop,
      distance: calculateDistance(userLat, userLng, shop.latitude, shop.longitude)
    })).filter(shop => shop.distance <= searchRadius);

    if (category && category !== 'All') {
      filteredShops = filteredShops.filter(shop => shop.type === category);
    }

    filteredShops.sort((a, b) => a.distance - b.distance);

    res.json({
      success: true,
      data: filteredShops,
      count: filteredShops.length,
      userLocation: { latitude: userLat, longitude: userLng }
    });
  } catch (error) {
    console.error("Error in nearby shops endpoint:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message
    });
  }
});

router.get("/search", (req, res) => {
  try {
    const { q, category, latitude, longitude } = req.query;
    
    let results = shops;

    if (q) {
      const query = q.toLowerCase();
      results = results.filter(shop => 
        shop.name.toLowerCase().includes(query) ||
        shop.type.toLowerCase().includes(query) ||
        shop.address.toLowerCase().includes(query) ||
        shop.products.some(product => 
          product.toLowerCase().includes(query)
        ) ||
        shop.description.toLowerCase().includes(query)
      );
    }
    
    if (category && category !== 'All') {
      results = results.filter(shop => shop.type === category);
    }

    if (latitude && longitude) {
      const userLat = parseFloat(latitude);
      const userLng = parseFloat(longitude);
      results = results.map(shop => ({
        ...shop,
        distance: calculateDistance(userLat, userLng, shop.latitude, shop.longitude)
      })).sort((a, b) => a.distance - b.distance);
    }

    res.json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    console.error("Error in search endpoint:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message
    });
  }
});

router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const shop = shops.find(s => s.id === id);
    
    if (!shop) {
      return res.status(404).json({
        error: "Shop not found"
      });
    }

    res.json({
      success: true,
      data: shop
    });
  } catch (error) {
    console.error("Error in get shop by ID:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message
    });
  }
});

router.get("/", (req, res) => {
  try {
    const { category, limit } = req.query;
    
    let results = shops;

    if (category && category !== 'All') {
      results = results.filter(shop => shop.type === category);
    }

    if (limit) {
      results = results.slice(0, parseInt(limit));
    }

    res.json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    console.error("Error in get all shops:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message
    });
  }
});

module.exports = router;