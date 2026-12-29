import { ApiRequest, ApiResponse, parseBody } from './_http.js';
import { verifyToken } from './_auth.js';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { token } = parseBody(req);
  return res.status(verifyToken(token) ? 200 : 401).json({ ok: verifyToken(token) });
}
