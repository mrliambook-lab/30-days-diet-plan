import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const genAI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  const fallbackQuotes = [
    "Every choice you make today is a vote for the person you want to become.",
    "Believe you can and you're halfway there.",
    "The only bad workout is the one that didn't happen.",
    "Success starts with self-discipline.",
    "Your only limit is you.",
    "Small daily improvements are the key to long-term results.",
    "Healthy is a way of life, not a destination."
  ];

  // API Route for motivation quotes
  app.get("/api/motivation", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not set");
      }

      const prompt = "Generate a short, powerful, and inspiring one-sentence motivation quote for someone on a 30-day weight loss journey. Don't use quotes. Keep it fresh and unique.";
      const result = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });
      res.json({ quote: result.text.trim() });
    } catch (error: any) {
      // Check for rate limit error (429)
      const isRateLimit = error?.status === 429 || error?.message?.includes("429") || error?.message?.includes("RESOURCE_EXHAUSTED");
      
      if (isRateLimit) {
        console.warn("Gemini API rate limit exceeded. Using fallback quote.");
      } else {
        console.error("Error generating quote:", error);
      }

      const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
      res.json({ quote: randomQuote });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
