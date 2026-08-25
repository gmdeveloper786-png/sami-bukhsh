type RateRecord = { count: number; expiresAt: number };

const records = new Map<string, RateRecord>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

export function checkRateLimit(key: string, now = Date.now()) {
  const current = records.get(key);
  if (!current || current.expiresAt <= now) {
    records.set(key, { count: 1, expiresAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (current.count >= MAX_REQUESTS) {
    return { allowed: false, retryAfterSeconds: Math.ceil((current.expiresAt - now) / 1000) };
  }
  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export const rateLimitConfig = { windowMs: WINDOW_MS, maxRequests: MAX_REQUESTS } as const;
