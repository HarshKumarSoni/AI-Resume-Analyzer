
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { PDFParse } = require("pdf-parse");
const { GoogleGenAI } = require("@google/genai");

require("dotenv").config();

// Initialize Gemini AI
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Initialize Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Configure PDF upload
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed!"));
    }
  },
});

// Home route
app.get("/", (req, res) => {
  res.send("AI Resume Analyzer Backend is running!");
});

// Backend connection test
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Hello from Express Backend!",
  });
});

// Gemini connection test
app.get("/api/gemini-test", async (req, res) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: "Say hello in one sentence.",
    });

    res.json({
      success: true,
      message: response.text,
    });
  } catch (error) {
    console.error("Gemini error:", error);

    res.status(500).json({
      success: false,
      message: "Gemini connection failed!",
    });
  }
});

// Resume upload and AI analysis
app.post("/api/upload", upload.single("resume"), async (req, res) => {
  let parser;

  try {
    const { jobDescription } = req.body;

    // Validate job description
    if (!jobDescription || !jobDescription.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a Job Description!",
      });
    }

    // Validate uploaded file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a resume!",
      });
    }

    // Extract PDF text
    parser = new PDFParse({
      data: req.file.buffer,
    });

    const result = await parser.getText();
    const extractedText = result.text;

    if (!extractedText || !extractedText.trim()) {
      return res.status(400).json({
        success: false,
        message: "No readable text found in this PDF.",
      });
    }

    // Analyze resume using Gemini
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
You are an expert resume analyzer.

Analyze the resume against the job description.

RESUME:
${extractedText}

JOB DESCRIPTION:
${jobDescription}

Return ONLY valid JSON using exactly this structure:

{
  "score": 75,
  "summary": "A short overall assessment.",
  "matchedSkills": ["JavaScript", "React"],
  "missingSkills": ["Docker", "AWS"],
  "strengths": ["Good project experience"],
  "suggestions": ["Add measurable achievements to your resume."]
}

Instructions:
- Score must be an integer from 0 to 100.
- Evaluate skills and experience based on the provided text.
- Do not invent qualifications or experience.
- Keep suggestions practical and relevant.
- Return all six fields.
      `,
      config: {
        responseMimeType: "application/json",
      },
    });

    // Parse AI response
    const analysis = JSON.parse(response.text);

    // Validate AI response structure
    const requiredFields = [
      "score",
      "summary",
      "matchedSkills",
      "missingSkills",
      "strengths",
      "suggestions",
    ];

    const hasAllFields = requiredFields.every(
      (field) => Object.prototype.hasOwnProperty.call(analysis, field)
    );

    if (!hasAllFields) {
      throw new Error("Invalid AI response structure.");
    }

    // Send results to frontend
    res.json({
      success: true,
      message: "Resume analyzed successfully!",
      fileName: req.file.originalname,
      analysis,
    });

  } catch (error) {
    console.error("Resume analysis error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to analyze resume. Please try again.",
    });

  } finally {
    if (parser) {
      try {
        await parser.destroy();
      } catch (error) {
        console.error("PDF cleanup error:", error);
      }
    }
  }
});

// Handle upload and server errors
app.use((err, req, res, next) => {
  console.error("Server error:", err);

  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "File size must be less than 5 MB!"
          : err.message,
    });
  }

  if (err.message === "Only PDF files are allowed!") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  res.status(500).json({
    success: false,
    message: "Something went wrong on the server!",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
