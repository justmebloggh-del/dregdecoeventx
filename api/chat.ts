import { GoogleGenAI } from '@google/genai';
import { ApiRequest, ApiResponse, clientIp, parseBody } from './_http.js';

const SYSTEM = `You are the AI Eventx Consultant for ODREG DECO & EVENTX SERVICES.
ODREG is located at 15 Manvers Street, Kingston upon Hull, UK.
Contacts: +447442852561, +233202350250.
Email: odregconsult@gmail.com.
We specialize in Eventx Consulting, Decoration, Coordination, Protocol, and Tour Management in both UK and Ghana.
Provide helpful, elegant, and professional advice to potential clients. Keep responses concise and always encourage them to contact us for a detailed quote.`;

const hits = new Map<string, number[]>();
const LIMIT = 10; // requests per IP per 10 minutes (best-effort; resets on cold start)

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: 'AI consultant is not configured.' });

  const ip = clientIp(req);
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= LIMIT) return res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
  hits.set(ip, [...recent, now]);

  const { prompt } = parseBody(req);
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 1000) {
    return res.status(400).json({ error: 'Please send a question of up to 1000 characters.' });
  }
  try {
    const ai = new GoogleGenAI({ apiKey: key });
    const r = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { systemInstruction: SYSTEM, temperature: 0.7 },
    });
    return res.status(200).json({ text: r.text ?? '' });
  } catch (e) {
    console.error('Gemini error', e);
    return res.status(502).json({ error: 'upstream' });
  }
}
