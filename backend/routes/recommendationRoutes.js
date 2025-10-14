// routes/recommendationRoutes.js
const express = require("express");
const router = express.Router();


// GET /api/sensor-data
router.get("/sensor-data", (req, res) => {
  res.json({
    plotId: "plot_1",
    plotName: "Plot 1",
    sensorReadings: [
      { 
        icon: "🌡️", 
        label: "Temperature", 
        value: "28°C", 
        plot: "Plot 1",
        unit: "°C",
        status: "normal"
      },
      { 
        icon: "💧", 
        label: "Soil Moisture", 
        value: "15%", 
        plot: "Plot 1",
        unit: "%",
        status: "low"
      },
      { 
        icon: "☀️", 
        label: "Sunlight", 
        value: "8 hours", 
        plot: "Plot 1",
        unit: "hours",
        status: "optimal"
      },
      { 
        icon: "🌱", 
        label: "Soil pH", 
        value: "6.5", 
        plot: "Plot 1",
        unit: "pH",
        status: "optimal"
      }
    ]
  });
});

// GET /api/plots
router.get("/plots", (req, res) => {
  res.json({
    plots: [
      { id: "plot_1", name: "Plot 1", size: "2 acres", location: "North Field" },
      { id: "plot_2", name: "Plot 2", size: "1.5 acres", location: "South Field" },
      { id: "plot_3", name: "Plot 3", size: "3 acres", location: "East Field" }
    ]
  });
});

// POST /api/analyze-farm
router.post("/analyze-farm", (req, res) => {
  const { plotId, season, preferences } = req.body;
  
  // This would typically analyze sensor data and return crop recommendations
  res.json({
    analysisId: "analysis_123",
    timestamp: new Date().toISOString(),
    recommendedCrops: [
      {
        id: "crop_1",
        name: "Sorghum",
        image: "https://media.istockphoto.com/id/836027600/photo/field-of-sorghum.webp?a=1&b=1&s=612x612&w=0&k=20&c=4tf4i1rEmYxaQsuj9Bc5JQGSGHpjSXijW2OfemrrP20=",
        droughtResistance: "8/10",
        waterRequirement: "Low",
        potentialYield: "High",
        estimatedPrice: "₹2,507/Kg",
        suitabilityScore: 92,
        growthPeriod: "90-120 days",
        soilType: "Well-drained loamy soil",
        season: "Kharif",
        nutrients: ["Nitrogen", "Phosphorus", "Potassium"]
      },
      {
        id: "crop_2",
        name: "Pearl Millet",
        image: "https://media.istockphoto.com/id/2212889186/photo/it-is-widely-consumed-crop-ripped-bajra-pearl-in-the-field-crop-of-pearl-millet-pear-millet.webp?a=1&b=1&s=612x612&w=0&k=20&c=GepiIKAYcSxjsAfw9VtY2BFCfxzMSdTfBWLjeoxi2Ok=",
        droughtResistance: "8/10",
        waterRequirement: "Low",
        potentialYield: "Medium",
        estimatedPrice: "₹3,509/Kg",
        suitabilityScore: 88,
        growthPeriod: "75-100 days",
        soilType: "Sandy loam soil",
        season: "Kharif",
        nutrients: ["Iron", "Calcium", "Fiber"]
      },
      {
        id: "crop_3",
        name: "Cowpeas",
        image: "https://media.istockphoto.com/id/2182924754/photo/cowpea-plantation-in-agricultural-land-vigna-unguiculata.webp?a=1&b=1&s=612x612&w=0&k=20&c=Of69nXWX_jWrHuKG0x3kJeBqMjHoTRZNGZZ4K3Tw8XM=",
        droughtResistance: "7/10",
        waterRequirement: "Medium",
        potentialYield: "Medium",
        estimatedPrice: "₹2,800/Kg",
        suitabilityScore: 85,
        growthPeriod: "65-90 days",
        soilType: "Well-drained soil",
        season: "Kharif/Rabi",
        nutrients: ["Protein", "Fiber", "Vitamins"]
      }
    ],
    analysisSummary: {
      soilCondition: "Good",
      waterAvailability: "Limited",
      climateSuitability: "Optimal",
      recommendations: "Focus on drought-resistant crops"
    }
  });
});

// GET /api/crop-details/:cropId
router.get("/crop-details/:cropId", (req, res) => {
  const { cropId } = req.params;
  
  res.json({
    id: cropId,
    name: "Sorghum",
    description: "Sorghum is a drought-tolerant crop suitable for arid regions...",
    detailedInfo: {
      scientificName: "Sorghum bicolor",
      family: "Poaceae",
      optimalTemperature: "25-35°C",
      rainfallRequirement: "450-650 mm",
      soilpH: "5.5-7.5",
      harvestingTime: "90-120 days"
    },
    cultivationTips: [
      "Sow during monsoon season",
      "Maintain proper spacing",
      "Use organic fertilizers"
    ]
  });
});

module.exports = router;