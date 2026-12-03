import express from 'express';
import Groq from 'groq-sdk';

const app = express();
app.use(express.json());

// Your custom access code for AUREL
const MY_ACCESS_CODE = 'aurel-secret-123';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post('/api/chat', async (req, res) => {
  const authHeader = req.headers.authorization || req.body.accessCode;
  if (authHeader !== MY_ACCESS_CODE && authHeader !== `Bearer ${MY_ACCESS_CODE}`) {
    return res.status(401).json({ error: 'Invalid access code' });
  }

  try {
    const userPrompt = req.body.prompt || req.body.message;
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: userPrompt }],
    });

    res.json({ reply: completion.choices[0]?.message?.content || "" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
