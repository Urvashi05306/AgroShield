// routes/pestRoutes.js
const express = require("express");
const router = express.Router();

// POST /api/pest/analyze - Analyze pest/disease from image
router.post("/pest/analyze", (req, res) => {
  // In real implementation, you would process the image here
  // For dummy implementation, return mock analysis
  
  const mockAnalysis = {
    success: true,
    analysis: {
      id: "analysis_123",
      diseaseName: "Leaf Rust",
      confidence: 0.87,
      description: "Fungal disease causing orange-brown pustules on leaves. Common in wheat and barley crops.",
      treatment: [
        "Apply fungicide containing propiconazole",
        "Remove and destroy infected leaves",
        "Ensure proper air circulation",
        "Avoid overhead irrigation"
      ],
      preventiveMeasures: [
        "Plant resistant varieties",
        "Practice crop rotation",
        "Maintain proper spacing between plants"
      ],
      severity: "Medium",
      recommendedProducts: [
        {
          name: "RustGuard Fungicide",
          dosage: "2ml per liter of water",
          frequency: "Every 15 days"
        }
      ]
    }
  };

  // Simulate processing delay
  setTimeout(() => {
    res.json(mockAnalysis);
  }, 2000);
});

// GET /api/pest/treatment/:diseaseId - Get detailed treatment
router.get("/pest/treatment/:diseaseId", (req, res) => {
  const { diseaseId } = req.params;
  
  const treatments = {
    "analysis_123": {
      success: true,
      treatment: {
        immediateActions: [
          "Isolate affected plants",
          "Remove severely infected leaves",
          "Apply recommended fungicide"
        ],
        longTermManagement: [
          "Improve soil drainage",
          "Practice crop rotation",
          "Use resistant varieties next season"
        ],
        organicOptions: [
          "Neem oil spray",
          "Baking soda solution",
          "Garlic and chili spray"
        ]
      }
    }
  };

  const treatment = treatments[diseaseId] || {
    success: false,
    error: "Treatment not found"
  };

  res.json(treatment);
});

// POST /api/pest/similar-cases - Get similar historical cases
router.post("/pest/similar-cases", (req, res) => {
  const { diseaseName } = req.body;
  
  const similarCases = [
    {
      id: "case_1",
      location: "Punjab",
      crop: "Wheat",
      outcome: "Successfully treated",
      duration: "2 weeks",
      farmer: "Singh Farms"
    },
    {
      id: "case_2", 
      location: "Haryana",
      crop: "Barley",
      outcome: "Prevented spread",
      duration: "3 weeks",
      farmer: "Verma Agro"
    }
  ];

  res.json({
    success: true,
    similarCases
  });
});

// GET /api/pest/common-diseases - Get list of common diseases
router.get("/pest/common-diseases", (req, res) => {
  const commonDiseases = [
    {
      id: "disease_1",
      name: "Powdery Mildew",
      symptoms: "White powdery spots on leaves",
      crops: ["Cucumber", "Squash", "Grapes"]
    },
    {
      id: "disease_2",
      name: "Blight",
      symptoms: "Dark spots on leaves and stems", 
      crops: ["Tomato", "Potato"]
    },
    {
      id: "disease_3",
      name: "Root Rot",
      symptoms: "Wilting, yellowing leaves, root decay",
      crops: ["All crops"]
    }
  ];

  res.json({ commonDiseases });
});

module.exports = router;