// routes/schemesRoutes.js
const express = require("express");
const router = express.Router();

// GET /api/schemes
router.get("/schemes", (req, res) => {
  const { search } = req.query;
  
  const schemes = [
    {
      id: "scheme_1",
      name: "Pradhan Mantri Krishi Sinchai Yojana",
      description: "Financial assistance for irrigation systems",
      icon: "Sprout",
      iconColor: "#22c55e",
      bgColor: "#f0fdf4"
    },
    {
      id: "scheme_2",
      name: "Pradhan Mantri Fasal Bima Yojana",
      description: "Support for crop insurance",
      icon: "Shield",
      iconColor: "#3b82f6",
      bgColor: "#f0f9ff"
    },
    {
      id: "scheme_3",
      name: "Paramparagat Krishi Vikas Yojana",
      description: "Promoting organic farming practices",
      icon: "Leaf",
      iconColor: "#059669",
      bgColor: "#f0fdfa"
    },
    {
      id: "scheme_4",
      name: "Sub-Mission on Agricultural Mechanization",
      description: "Subsidies for agricultural machinery",
      icon: "Truck",
      iconColor: "#f97316",
      bgColor: "#fff7ed"
    }
  ];

  // Filter by search query if provided
  let filteredSchemes = schemes;
  if (search) {
    filteredSchemes = schemes.filter(scheme => 
      scheme.name.toLowerCase().includes(search.toLowerCase()) ||
      scheme.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json({
    schemes: filteredSchemes
  });
});

// GET /api/schemes/:schemeId
router.get("/schemes/:schemeId", (req, res) => {
  const { schemeId } = req.params;

  const schemeDetails = {
    id: schemeId,
    name: "Pradhan Mantri Krishi Sinchai Yojana",
    description: "Financial assistance for irrigation systems",
    fullDescription: "This scheme aims to enhance physical access to water on farms and expand cultivable area under assured irrigation. It focuses on end-to-end solutions in irrigation supply chain.",
    benefits: [
      "Up to 50% subsidy on irrigation equipment",
      "Drip and sprinkler irrigation support",
      "Water harvesting structures assistance",
      "Micro-irrigation systems funding"
    ],
    eligibility: "Small and marginal farmers, Farmer Producer Organizations (FPOs), State Governments",
    documentsRequired: [
      "Aadhaar Card",
      "Land ownership documents",
      "Bank account details",
      "Passport size photograph"
    ],
    applicationProcess: [
      "Visit the official PMKSY portal",
      "Register with basic details",
      "Fill the application form",
      "Upload required documents",
      "Submit for verification"
    ],
    contact: "1800-180-1551",
    website: "https://pmksy.gov.in",
    lastDate: "2024-12-31"
  };

  res.json(schemeDetails);
});

module.exports = router;