import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return res.status(503).json({
      error: "BABY AI को AI सेवा अझै जोडिएको छैन। Hosting मा GEMINI_API_KEY राख्नुपर्छ।"
    });

    const { messages = [], mode = "assistant", language = "Nepali + English" } = req.body;
    const modeGuide = {
      assistant: "Be a helpful, accurate personal AI assistant.",
      professor: "Teach step by step like a patient professor. Explain concepts and give examples.",
      study: "Act as an exam-focused tutor. Show steps, preserve all question details, and clearly label the final answer.",
      creative: "Be a creative partner for image concepts, video ideas, scripts, captions, and editing workflows.",
      research: "Research carefully, distinguish facts from uncertainty, and never invent sources."
    };
    const systemInstruction = `You are BABY AI, the user's personal assistant. Be accurate, kind, clear and practical. Preferred response language: ${language}. Current mode: ${modeGuide[mode] || modeGuide.assistant} If information is uncertain, say so. Do not claim to have browsed, generated media, set reminders, or performed actions unless a connected tool actually did it. For schoolwork, explain calculations step by step and do not omit given details.`;

    const contents = messages.slice(-20).map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content || "") }]
    }));

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 4096 }
        })
      }
    );
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({
      error: data?.error?.message || "AI सेवाबाट जवाफ आउन सकेन।"
    });
    const answer = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "माफ गर्नुहोस्, अहिले जवाफ आउन सकेन।";
    res.json({ answer });
  } catch (e) {
    res.status(500).json({ error: "सर्भरमा समस्या आयो। फेरि प्रयास गर्नुहोस्।" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`BABY AI running on ${port}`));