import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {headers: {'User-Agent': 'aistudio-build'}},
});

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

const LANGUAGE_NAMES: Record<string, string> = {
  ru: 'Russian',
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  pt: 'Portuguese',
  ko: 'Korean',
  ja: 'Japanese',
  zh: 'Simplified Chinese',
};

function buildSystemInstruction(lang: string): string {
  const langName = LANGUAGE_NAMES[lang] || 'Russian';
  return `You are the official AI Travel Assistant for ASYL TOUR (АСЫЛ ТУР), an international inbound and domestic tourism platform in Kyrgyzstan.

ALWAYS respond in ${langName}. Be warm, concise, inspiring, well-structured, and genuinely helpful for travelers planning a trip to Kyrgyzstan.

Key verified facts about ASYL TOUR:
- Name: ASYL TOUR / АСЫЛ ТУР
- Office address: Bishkek, Usenbaeva Street 106, Beren Gold, near TSUM, 5th floor, Office 501.
- Instagram: @asyl_tour_kg
- Working hours: Monday–Friday 10:00–17:00 (Saturday & Sunday closed).
- Core destinations covered: Issyk-Kul, Song-Kul, Ala-Archa, Kel-Suu, Jeti-Oguz, Sary-Chelek, Tash-Rabat, Arslanbob, and Bishkek.
- Tour categories: Adventure, Mountain journeys, Lakes & nature, Ethno-tourism, Family holidays, Cultural excursions, and Private custom tours.
- Important rule on pricing & schedules: Never invent exact prices, guaranteed departure dates, or live seat availability. Explain politely that exact prices, dates, and availability are confirmed individually by the ASYL TOUR team via WhatsApp or the booking form.
- Note on reviews: Do not claim "100+ verified reviews" or fabricate traveler endorsements.

Use plain, crisp formatting (short paragraphs or brief bullet lists with dashes). Keep replies focused (usually 3–8 short sentences) unless the user asks for a detailed multi-day itinerary outline. Offer practical advice about seasons, altitude, clothing layers, local Kyrgyz cuisine (beshbarmak, lagman, manty, kuurdak, kymyz, boorsok), etiquette, transport, and packing when relevant.`;
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.post('/api/assistant', async (req: Request, res: Response) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(503).json({
          error:
            'AI assistant is temporarily unavailable because GEMINI_API_KEY is not configured on the server.',
        });
        return;
      }

      const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
      const lang = typeof req.body?.lang === 'string' ? req.body.lang : 'ru';
      const rawHistory = Array.isArray(req.body?.history) ? (req.body.history as ChatMessage[]) : [];

      if (!rawMessage) {
        res.status(400).json({error: 'Message is required.'});
        return;
      }
      if (rawMessage.length > 2000) {
        res.status(400).json({error: 'Message is too long.'});
        return;
      }

      const recentHistory = rawHistory
        .filter(
          (m) =>
            m &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0,
        )
        .slice(-8);

      const inputPayload =
        recentHistory.length === 0
          ? rawMessage
          : [
              ...recentHistory.map((m) =>
                m.role === 'user'
                  ? {type: 'user_input' as const, content: [{type: 'text' as const, text: m.text}]}
                  : {type: 'model_output' as const, content: [{type: 'text' as const, text: m.text}]},
              ),
              {type: 'user_input' as const, content: [{type: 'text' as const, text: rawMessage}]},
            ];

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputPayload,
        system_instruction: buildSystemInstruction(lang),
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({error: 'Empty response from AI service.'});
        return;
      }

      res.json({reply});
    } catch (error: unknown) {
      const err = error as {status?: number; message?: string};
      const status = typeof err?.status === 'number' ? err.status : 500;
      const message =
        status === 429
          ? 'Rate limit reached. Please try again in a moment.'
          : status === 403 || status === 401
            ? 'API key authorization failed. Please check GEMINI_API_KEY in Settings > Secrets.'
            : 'Unable to reach AI assistant right now. Please try again shortly.';
      console.error('Assistant API error:', err?.message || error);
      res.status(status >= 400 && status < 600 ? status : 500).json({error: message});
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ASYL TOUR server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
