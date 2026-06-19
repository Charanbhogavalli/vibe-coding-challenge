import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const port = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Keep all keys server-side
  const geminiKey = process.env.GEMINI_API_KEY;

  let ai: GoogleGenAI | null = null;
  if (geminiKey && geminiKey !== "MY_GEMINI_API_KEY") {
    try {
      ai = new GoogleGenAI({ apiKey: geminiKey });
    } catch (e) {
      console.error("Failed to initialize Google Gen AI:", e);
    }
  }

  // Gemini secure API proxy
  app.post('/api/gemini/explain', async (req, res) => {
    const { transport, food, electricity, recycling, score } = req.body;

    const childPrompt = `
      You are "Earthy", a friendly personified Planet Earth from the "Planet Pal" game.
      Explain the following sustainable behavior profile of a child to them in a simple, highly encouraging, playful manner (as if talking directly to a 6-10 year old child). Use simple metaphors, excitement, and warmth.

      CHILD PROFILE:
      - Transport: ${transport || 'Bicycle'}
      - Food Diet: ${food || 'Vegetarian'}
      - Electricity Usage Level: ${electricity || 'Low'}
      - Recycle Habit: ${recycling || 'Always'}
      - Total Eco Score: ${score || 25} (where 0-40 is Paradise, 41-80 is Normal, 81+ is Sad)

      Please respond with structured JSON containing:
      1. earthMessage: A 2-3 sentence personalized message from you, "Earthy", describing how the child's specific choices make your winds, trees, and water feel.
      2. funFacts: A list of exactly 3 fun, childlike climate/nature trivia facts (e.g. "Did you know trees can talk through their roots of mushrooms?").
      3. tips: A list of exactly 3 easy, playful daily quests they can do to improve or maintain their score (e.g. "Draw a funny face on your recycle bin!", "Challenge your friends to a 4-minute shower race!").

      Be warm, enthusiastic, and speak like a friendly planet!
    `;

    if (!ai) {
      console.warn("GEMINI_API_KEY is not defined or configured. Using local fallback generator.");
      const isParadise = score <= 40;
      const isNormal = score > 40 && score <= 80;
      
      return res.json({
        earthMessage: isParadise 
          ? `Yay! Your choices make my oceans wave with joy and my trees throw flower-petal parties! Because you pedaled your bicycle and recycled always, my air feels clean and sweet.`
          : isNormal 
          ? `You are doing a neat job! My rivers are hummimg a happy tune, but we can make my flowers smile even wider if we reduce our red car trips and eat more yummy green vegetables!`
          : `Oh! My skies feel a bit dusty and my oceans are wearing a tiny frown today. But don't worry, my little hero, we can team up! Doing quick showers and turning off unused lamps will make me shine again!`,
        funFacts: [
          "Did you know that trees can share sugars and secret whispers with each other through tiny networks of mushrooms in the soil? It is like their own natural internet!",
          "Walking and bicycling do not have puffing tailpipes, which means my cute butterfly and bumblebee friends can dance in super fresh, clean air!",
          "Paper and plastic can be melted down and re-shaped into cool new toys, boxes, and notebooks when you toss them into the recycle bin!"
        ],
        tips: [
          "Be a Light Knight! Turn off the bedroom lights when you leave, so they do not drain my sleepy energy grids.",
          "Write a cool story or draw a friendly face with chalk on your recycling bin to make dropping soda cans fun!",
          "Play the Water Race! Use a fun sand timer to see if you can wash and rinse during a 4-minute shower song."
        ]
      });
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: childPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              earthMessage: { type: "STRING" },
              funFacts: { type: "ARRAY", items: { type: "STRING" } },
              tips: { type: "ARRAY", items: { type: "STRING" } }
            },
            required: ["earthMessage", "funFacts", "tips"]
          }
        }
      });

      const responseText = response.text || '';
      const data = JSON.parse(responseText);
      res.json(data);
    } catch (e: any) {
      console.warn("Gemini API call failed, using high-quality local fallback:", e?.message || e);
      const isParadise = score <= 40;
      const isNormal = score > 40 && score <= 80;
      
      res.json({
        earthMessage: isParadise 
          ? `Yay! Your choices make my oceans wave with joy and my trees throw flower-petal parties! Because you pedaled your bicycle and recycled always, my air feels clean and sweet.`
          : isNormal 
          ? `You are doing a neat job! My rivers are humming a happy tune, but we can make my flowers smile even wider if we reduce our red car trips and eat more yummy green vegetables!`
          : `Oh! My skies feel a bit dusty and my oceans are wearing a tiny frown today. But don't worry, my little hero, we can team up! Doing quick showers and turning off unused lamps will make me shine again!`,
        funFacts: [
          "Did you know that trees can share sugars and secret whispers with each other through tiny networks of mushrooms in the soil? It is like their own natural internet!",
          "Walking and bicycling do not have puffing tailpipes, which means my cute butterfly and bumblebee friends can dance in super fresh, clean air!",
          "Paper and plastic can be melted down and re-shaped into cool new toys, boxes, and notebooks when you toss them into the recycle bin!"
        ],
        tips: [
          "Be a Light Knight! Turn off the bedroom lights when you leave, so they do not drain my sleepy energy grids.",
          "Write a cool story or draw a friendly face with chalk on your recycling bin to make dropping soda cans fun!",
          "Play the Water Race! Use a fun sand timer to see if you can wash and rinse during a 4-minute shower song."
        ]
      });
    }
  });

  // Serve static files in production or hook up Vite middlewares in development
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Express server running on http://0.0.0.0:${port}`);
  });
}

startServer();
