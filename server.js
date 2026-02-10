// server.js

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const {
  calcFibonacci,
  calcPrime,
  calcLcm,
  calcHcf,
} = require("./helper");

// Gemini SDK
const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL;

// GET /health
app.get("/health", (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL,
  });
});

// POST /bfhl
app.post("/bfhl", async (req, res) => {
  const body = req.body;
  let keyCount = Object.keys(body).length;

  // Must contain exactly 1 key
  if (keyCount !== 1) {
    return res.status(400).json({
      is_success: false,
      message: "Request must contain exactly one field",
    });
  }

  try {
    if (body.fibonacci !== undefined) {
      let n = body.fibonacci;
      if (typeof n !== "number" || n < 0) {
        throw new Error("Invalid fibonacci input");
      }
      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: calcFibonacci(n),
      });
    }

    if (body.prime !== undefined) {
      let arr = body.prime;
      if (!Array.isArray(arr)) throw new Error("Invalid array");
      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: calcPrime(arr),
      });
    }

    if (body.lcm !== undefined) {
      let arr = body.lcm;
      if (!Array.isArray(arr)) throw new Error("Invalid array");
      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: calcLcm(arr),
      });
    }

    if (body.hcf !== undefined) {
      let arr = body.hcf;
      if (!Array.isArray(arr)) throw new Error("Invalid array");
      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: calcHcf(arr),
      });
    }

    if (body.AI !== undefined) {
      let question = body.AI;
      if (typeof question !== "string") throw new Error("Invalid question");

      // Initialize Gemini client
      const aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
      });

      // Generate AI response
      const aiResponse = await aiClient.models.generateContent({
        model: "gemini-2.5-flash", // or whichever model you have access to
        contents: question,
      });

      // Extract text reply
      let aiText = aiResponse.text || "";

      return res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL,
        data: aiText.trim(),
      });
    }

    throw new Error("Unknown field");
  } catch (error) {
    return res.status(400).json({
      is_success: false,
      message: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`API is running on port ${PORT}`);
});
