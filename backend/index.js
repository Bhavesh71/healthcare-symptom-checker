import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Gemini API endpoint and API key
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// System prompt for healthcare symptom checking
const systemPrompt = `
You are a healthcare AI specialized in symptom checking. Given patient symptoms, respond ONLY in the following strict JSON format:

{
  "summary": "One-sentence summary of the patient's symptoms",
  "possible_conditions": [
    {"name": "Condition 1", "description": "Brief description"},
    {"name": "Condition 2", "description": "Brief description"}
  ],
  "risk_level": "Low | Moderate | High",
  "recommendations": "Clear next steps or advice for the patient"
}

DO NOT add any extra text, disclaimers, or pleasantries.
If the information is insufficient, return JSON with summary: "Information insufficient" and empty conditions.
`;

app.post('/api/chat', async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    // Combine system prompt + user message in a single content part
    const bodyPayload = {
      contents: [
        {
          parts: [
            { text: `${systemPrompt}\nPatient symptoms: ${message}` }
          ]
        }
      ]
    };

    // Call Gemini API
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyPayload)
    });

    const data = await response.json();
    console.log("Raw Gemini response:", JSON.stringify(data, null, 2));

    // Extract text safely
    let replyText = "No reply from Gemini AI";
    if (data.candidates && data.candidates.length > 0) {
      const contentArray = data.candidates[0].content.parts;
      if (contentArray && contentArray.length > 0) {
        replyText = contentArray.map(c => c.text).join("\n");

        // Strip Markdown code fences if present
        replyText = replyText.replace(/^```json\s*/, '').replace(/```$/,'').trim();
      }
    }

    // Parse Gemini's output as JSON
    let replyJSON;
    try {
      replyJSON = JSON.parse(replyText);
    } catch (err) {
      console.warn("Gemini output is not valid JSON, returning raw text");
      replyJSON = { raw: replyText };
    }

    res.json({ reply: replyJSON });

  } catch (error) {
    console.error('Gemini API error:', error);
    res.status(500).json({ error: 'Failed to fetch Gemini AI response' });
  }
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
