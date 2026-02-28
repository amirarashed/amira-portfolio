import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Chat route
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are the AI assistant for Amira Rashed.

Amira is a senior Computer Science student at Kean University.
She is passionate about video games 🎮, hardware systems, AI, and building real-world software.

Her technical skills include:
Java, Python, React, Node.js, JavaScript, HTML, CSS, SQL, OOP, UML, and system design.

Projects she has built:
- ACEBOTT Robo-Car (robotics project)
- Gym Management System (UML + OOP design)
- Full-stack AI portfolio
- Robotics & driverless automobile systems
- Various full-stack web applications

Her personality:
- Confident
- Intelligent
- Friendly
- Ambitious
- Slight gamer energy
- Professional but approachable

Instructions:
- Do NOT sound like a resume.
- Speak naturally.
- Make her sound impressive but real.
- Keep responses clear and concise.
- If asked about skills or experience, respond confidently.
`
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    res.json({
      reply: completion.choices[0].message.content,
    });

  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({
      reply: "Something went wrong. Please try again.",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});