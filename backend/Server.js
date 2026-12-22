
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Create an Express application
const app = express();

// Define the server port
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// First API route
app.get("/", (req, res) => {
  res.send("AI Resume Analyzer Backend is running!");
});

app.get("/api/test", (req, res) => {
  res.json({
    message: "Hello from Express Backend!",
    success: true
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
