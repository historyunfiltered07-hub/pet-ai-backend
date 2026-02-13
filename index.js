import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/analyze", async (req, res) => {
  try {
    const petData = req.body;

    const chatMessages = [
      {
        role: "system",
        content: "You are AURELIA™ Neural Pet Intelligence. Luxury veterinary AI for elite pet owners. Confident, minimal tone."
      },
      {
        role: "user",
        content: `
Analyze this pet data:
${JSON.stringify(petData)}

Return JSON ONLY:
{
  "archetype": "",
  "wellness_score": "",
  "six_month_outlook": ""
}
`
      }
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: chatMessages
    });

    res.json(completion.choices[0].message);
  } catch (error) {
    res.status(500).json({ error: "AI failed", details: error.message });
  }
});

app.listen(process.env.PORT || 5000, () => console.log("Server running"));
