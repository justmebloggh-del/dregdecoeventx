import { createHmac, timingSafeEqual } from 'node:crypto';

const TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

const secret = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || '';
const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('hex');

export const isConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

export const passwordMatches = (candidate: string): boolean => {
  const expected = process.env.ADMIN_PASSWORD || '';
  if (!expected) return false;
  const a = createHmac('sha256', 'cmp').update(candidate).digest();
  const b = createHmac('sha256', 'cmp').update(expected).digest();
  return timingSafeEqual(a, b);
};

export const issueToken = (): string => {
  const exp = String(Date.now() + TTL_MS);
  return `${exp}.${sign(exp)}`;
};

export const verifyToken = (token: unknown): boolean => {
  if (typeof token !== 'string' || !secret()) return false;
  const [exp, sig] = token.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = sign(exp);
  return sig.length === good.length && timingSafeEqual(Buffer.from(sig), Buffer.from(good));
};
