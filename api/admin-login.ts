import { ApiRequest, ApiResponse, clientIp, parseBody } from './_http.js';
import { isConfigured, issueToken, passwordMatches } from './_auth.js';

const attempts = new Map<string, { n: number; reset: number }>();

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!isConfigured()) return res.status(503).json({ error: 'Admin login is not configured on the server.' });

  const ip = clientIp(req);
  const now = Date.now();
  const rec = attempts.get(ip);
  if (rec && rec.reset > now && rec.n >= 8) return res.status(429).json({ error: 'Too many attempts. Try again in a few minutes.' });

  const { password } = parseBody(req);
  if (typeof password === 'string' && passwordMatches(password)) {
    attempts.delete(ip);
    return res.status(200).json({ token: issueToken() });
  }
  attempts.set(ip, { n: (rec && rec.reset > now ? rec.n : 0) + 1, reset: rec && rec.reset > now ? rec.reset : now + 10 * 60 * 1000 });
  await new Promise((r) => setTimeout(r, 600));
  return res.status(401).json({ error: 'Incorrect password.' });
}
