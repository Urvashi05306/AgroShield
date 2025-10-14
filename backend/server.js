const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require("./routes/authRoutes");
const marketplaceRoutes = require("./routes/marketplaceRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const botRoutes = require("./routes/botRoutes"); // ✅ Add this line
const recommendationRoutes = require('./routes/recommendationRoutes');
const communityRoutes = require('./routes/communityRoutes');
const schemesRoutes = require('./routes/schemesRoutes');
const learningRoutes = require('./routes/learningRoutes');
const irrigationRoutes = require('./routes/irrigationRoutes');

// Use routes
app.use("/", authRoutes);
app.use("/", marketplaceRoutes);
app.use("/", registrationRoutes);
app.use("/", dashboardRoutes);
app.use("/api", botRoutes); // ✅ Add this line
app.use('/api', recommendationRoutes);
app.use('/api', communityRoutes);
app.use('/api', schemesRoutes);
app.use('/api', learningRoutes);
app.use('/api', irrigationRoutes);

const PORT = 5000;

app.get("/", (req, res) => {
  res.json({ message: "Backend server is running!" });
});

// Handle 404 errors
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));