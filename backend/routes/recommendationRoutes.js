// routes/recommendationRoutes.js
const express = require("express");
const router = express.Router();

// GET /api/sensor-data with plotId parameter
router.get("/sensor-data", (req, res) => {
  const { plotId = "plot_1" } = req.query;
  
  // Mock sensor data for different plots
  const plotSensorData = {
    plot_1: {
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
        }
      ]
    },
    plot_2: {
      plotId: "plot_2",
      plotName: "Plot 2",
      sensorReadings: [
        { 
          icon: "🌡️", 
          label: "Temperature", 
          value: "26°C", 
          plot: "Plot 2",
          unit: "°C",
          status: "normal"
        },
        { 
          icon: "💧", 
          label: "Soil Moisture", 
          value: "22%", 
          plot: "Plot 2",
          unit: "%",
          status: "optimal"
        },
        { 
          icon: "☀️", 
          label: "Sunlight", 
          value: "6 hours", 
          plot: "Plot 2",
          unit: "hours",
          status: "low"
        }
      ]
    },
    plot_3: {
      plotId: "plot_3",
      plotName: "Plot 3",
      sensorReadings: [
        { 
          icon: "🌡️", 
          label: "Temperature", 
          value: "30°C", 
          plot: "Plot 3",
          unit: "°C",
          status: "high"
        },
        { 
          icon: "💧", 
          label: "Soil Moisture", 
          value: "18%", 
          plot: "Plot 3",
          unit: "%",
          status: "medium"
        },
        { 
          icon: "☀️", 
          label: "Sunlight", 
          value: "9 hours", 
          plot: "Plot 3",
          unit: "hours",
          status: "optimal"
        }
      ]
    }
  };

  const data = plotSensorData[plotId] || plotSensorData.plot_1;
  res.json(data);
});

// GET /api/plots - Get all available plots
router.get("/plots", (req, res) => {
  res.json({
    plots: [
      { id: "plot_1", name: "Plot 1", size: "2 acres", location: "North Field" },
      { id: "plot_2", name: "Plot 2", size: "1.5 acres", location: "South Field" },
      { id: "plot_3", name: "Plot 3", size: "3 acres", location: "East Field" }
    ]
  });
});

// POST /api/analyze-farm - Analyze farm data for specific plot
router.post("/analyze-farm", (req, res) => {
  const { plotId, season, preferences } = req.body;
  
  // Different recommendations based on plot
  const plotRecommendations = {
    plot_1: [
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
        season: "Kharif"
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
        season: "Kharif"
      }
    ],
    plot_2: [
      {
        id: "crop_3",
        name: "Rice",
        image: "https://media.istockphoto.com/id/471880369/photo/rice-field.webp?a=1&b=1&s=612x612&w=0&k=20&c=JhQqC7Pc2c9pX3Z1q4k7w8Q5Y6rM8nVvL9mN0oXj3E=",
        droughtResistance: "5/10",
        waterRequirement: "High",
        potentialYield: "Very High",
        estimatedPrice: "₹1,800/Kg",
        suitabilityScore: 85,
        growthPeriod: "100-150 days",
        soilType: "Clay soil",
        season: "Kharif"
      }
    ],
    plot_3: [
      {
        id: "crop_4",
        name: "Cotton",
        image: "https://media.istockphoto.com/id/1398473197/photo/cotton-field.webp?a=1&b=1&s=612x612&w=0&k=20&c=9QYQ7w3e3fL5mN5xY8rS9vY2W8nT5pB0cR6dNqyHjvU=",
        droughtResistance: "7/10",
        waterRequirement: "Medium",
        potentialYield: "Medium",
        estimatedPrice: "₹6,500/Quintal",
        suitabilityScore: 88,
        growthPeriod: "150-180 days",
        soilType: "Black soil",
        season: "Kharif"
      }
    ]
  };

  const recommendations = plotRecommendations[plotId] || plotRecommendations.plot_1;
  
  res.json({
    analysisId: "analysis_" + Date.now(),
    timestamp: new Date().toISOString(),
    plotId: plotId,
    recommendedCrops: recommendations,
    analysisSummary: {
      soilCondition: "Good",
      waterAvailability: plotId === "plot_1" ? "Limited" : "Adequate",
      climateSuitability: "Optimal",
      recommendations: "Focus on suitable crops for your plot conditions"
    }
  });
});

// GET /api/crop-details/:cropId
router.get("/crop-details/:cropId", (req, res) => {
  const { cropId } = req.params;
  
  const cropDetails = {
    crop_1: {
      id: cropId,
      name: "Sorghum",
      description: "Sorghum is a drought-tolerant crop suitable for arid regions. It's a staple food in many parts of the world and has excellent heat tolerance.",
      detailedInfo: {
        scientificName: "Sorghum bicolor",
        family: "Poaceae",
        optimalTemperature: "25-35°C",
        rainfallRequirement: "450-650 mm",
        soilpH: "5.5-7.5",
        harvestingTime: "90-120 days"
      }
    },
    crop_2: {
      id: cropId,
      name: "Pearl Millet",
      description: "Pearl millet is highly drought-resistant and grows well in dry conditions. It's rich in nutrients and requires minimal water.",
      detailedInfo: {
        scientificName: "Pennisetum glaucum",
        family: "Poaceae",
        optimalTemperature: "25-35°C",
        rainfallRequirement: "400-600 mm",
        soilpH: "6.0-7.5",
        harvestingTime: "75-100 days"
      }
    },
    crop_3: {
      id: cropId,
      name: "Rice",
      description: "Rice is a water-intensive crop that thrives in flooded conditions. It's a staple food for more than half the world's population.",
      detailedInfo: {
        scientificName: "Oryza sativa",
        family: "Poaceae",
        optimalTemperature: "20-35°C",
        rainfallRequirement: "1500-2000 mm",
        soilpH: "5.5-6.5",
        harvestingTime: "100-150 days"
      }
    },
    crop_4: {
      id: cropId,
      name: "Cotton",
      description: "Cotton is a fiber crop that requires warm temperatures and moderate rainfall. It's one of the most important commercial crops.",
      detailedInfo: {
        scientificName: "Gossypium hirsutum",
        family: "Malvaceae",
        optimalTemperature: "21-30°C",
        rainfallRequirement: "500-700 mm",
        soilpH: "6.0-7.5",
        harvestingTime: "150-180 days"
      }
    }
  };

  const details = cropDetails[cropId] || cropDetails.crop_1;
  res.json(details);
});

module.exports = router;