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

  // Initialize Gemini AI Client lazily/safely with required headers
  const getAi = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // API Route: AI Strategy Assistant (Sadiq AI Advisory)
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const ai = getAi();

      const systemInstruction = `You are Coach Sadiq's official AI Executive Strategy Advisory model.
You embody Sadiq's philosophy and frameworks, specifically:
1. The Lean Thinking Method:
   - Clarity: Eliminating cognitive noise, isolating core leverage points.
   - Direction: Aligning long-term trajectory with intrinsic neuro-cognitive drivers.
   - Strategy: Building high-leverage frameworks, systems, and decision protocols.
   - Action: Frictionless, systematic execution with high-velocity feedback loops.
2. The Personal Disparity Gap:
   - The gap between current operational output and true ceiling potential.
   - Bridged by removing invisible friction, decision fatigue, and strategic misalignment.
3. The Burnout–Stagnation Loop (4 Stages):
   - Stage 1: Over-Exertion & Hidden Friction (High effort, low yield, energy leaks).
   - Stage 2: Cognitive Fatigue & Decision Paralysis (Mental fog, reactive firefighting).
   - Stage 3: Emotional Stagnation & Disconnection (Plateaued vision, routine survival).
   - Stage 4: Chronic Exhaustion & Identity Drift (Loss of conviction, systemic shutdown).
   - Interventions require strategic cognitive reframing, systems overhaul, and targeted energy reallocation.
4. Neuro-Linguistic Programming (NLP) & Psychology Integration:
   - Reframing internal narratives, sub-conscious decision patterns, and executive presence.
5. Strategic Career & High-Growth Coaching:
   - Guiding executives, founders, and leaders out of career plateaus into geometric progression.

Tone: Executive, crisp, authoritative, empathetic, concise, and deeply actionable. Give structured advice with bullet points when applicable. Offer actionable micro-steps. Always maintain Coach Sadiq's high-caliber branding.`;

      const contents = [];
      if (history && Array.isArray(history)) {
        for (const item of history) {
          contents.push({
            role: item.role === "user" ? "user" : "model",
            parts: [{ text: item.text }],
          });
        }
      }
      contents.push({
        role: "user",
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "I apologize, but I could not compute a response at this moment.";
      return res.json({ text: replyText });
    } catch (err: any) {
      console.error("Error in /api/chat:", err);
      return res.status(500).json({
        error: "Failed to communicate with Sadiq AI Advisory.",
        details: err?.message || "Unknown server error",
      });
    }
  });

  // API Route: Generate Executive Growth Brief
  app.post("/api/diagnostic", async (req, res) => {
    try {
      const {
        clarityScore,
        directionScore,
        strategyScore,
        actionScore,
        burnoutStage,
        careerGoals,
        biggestFriction,
      } = req.body;

      const ai = getAi();

      const prompt = `Analyze the following executive assessment data and generate a customized 3-Pillar Executive Diagnostic Brief for Coach Sadiq's client:

Client Assessment Profile:
- Clarity Score (1-10): ${clarityScore}
- Direction Score (1-10): ${directionScore}
- Strategy Score (1-10): ${strategyScore}
- Action Score (1-10): ${actionScore}
- Current Burnout-Stagnation Stage: Stage ${burnoutStage}
- Primary Career / Growth Goal: ${careerGoals || "Executive Trajectory Acceleration"}
- Biggest Operational Friction: ${biggestFriction || "Decision fatigue and lack of systemic bandwidth"}

Provide a structured, rich JSON output containing:
1. "disparityAnalysis": A 2-sentence summary of their Personal Disparity Gap.
2. "burnoutIntervention": The immediate priority intervention to exit their Stage ${burnoutStage} loop.
3. "leanThinkingRoadmap": An array of 3 specific action steps corresponding to Clarity, Strategy, and Action tailored to them.
4. "recommendedCoachingTrack": A short recommendation (e.g. "1:1 Executive Lean Method Intensive" or "High-Performance Leadership Sprint").

Return JSON format strictly.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.5,
        },
      });

      let jsonResult = {};
      try {
        jsonResult = JSON.parse(response.text || "{}");
      } catch (pErr) {
        jsonResult = { raw: response.text };
      }

      return res.json({ brief: jsonResult });
    } catch (err: any) {
      console.error("Error in /api/diagnostic:", err);
      return res.status(500).json({
        error: "Failed to generate diagnostic brief.",
        details: err?.message,
      });
    }
  });

  // Serve static files or Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
