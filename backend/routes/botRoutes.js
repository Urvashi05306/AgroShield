// routes/botRoutes.js
const express = require("express");
const router = express.Router();

// Dummy bot responses data
const botResponses = {
  "what crop should i plant now": "Based on current season and soil conditions, I recommend Sorghum or Pearl Millet. Both are drought-resistant and suitable for your region.",
  "my soil moisture is low, what should i do": "For low soil moisture, consider drip irrigation and mulching. You can also plant drought-resistant crops like Cowpeas or Pearl Millet.",
  "show me nearby fertilizer shops": "I've found 3 fertilizer shops near you: 1) Green Agro (2km), 2) FarmCare (3.5km), 3) CropSolutions (5km)",
  "default": "I'm FarmBot, your agricultural assistant. I can help with crop recommendations, pest control advice, irrigation scheduling, and finding nearby resources. How can I assist you today?"
};

// GET /api/bot/suggestions - Get suggested questions
router.get("/bot/suggestions", (req, res) => {
  const suggestions = [
    "What crop should I plant now?",
    "My soil moisture is low, what should I do?",
    "Show me nearby fertilizer shops",
    "How to control pests in my crops?",
    "Best irrigation practices for my farm"
  ];

  res.json({
    success: true,
    suggestions: suggestions
  });
});

// POST /api/bot/message - Send message to bot and get response
router.post("/bot/message", (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Simple keyword matching for demo
    const userMessage = message.toLowerCase().trim();
    let botResponse = botResponses.default;

    // Check for matching keywords
    if (userMessage.includes("crop") && userMessage.includes("plant")) {
      botResponse = botResponses["what crop should i plant now"];
    } else if (userMessage.includes("soil") && userMessage.includes("moisture")) {
      botResponse = botResponses["my soil moisture is low, what should i do"];
    } else if (userMessage.includes("fertilizer") || userMessage.includes("shop")) {
      botResponse = botResponses["show me nearby fertilizer shops"];
    } else if (userMessage.includes("hello") || userMessage.includes("hi")) {
      botResponse = "Hello! I'm FarmBot, your agricultural assistant. How can I help you with your farming needs today?";
    }

    // Simulate API delay
    setTimeout(() => {
      res.json({
        success: true,
        response: botResponse,
        timestamp: new Date().toISOString()
      });
    }, 1000);

  } catch (error) {
    console.error("Bot API error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;