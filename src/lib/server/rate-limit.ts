const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_KEYS = 5000;

const hits = new Map<string, number[]>();

/**
 * Best-effort, per-instance throttle. It resets on redeploy and is not shared
 * between serverless instances.
 * TODO: For real abuse protection use the hosting platform's rate limiting or a
 * shared store, and consider a challenge such as Turnstile.
 */
export function isRateLimited(key: string, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return true;
  if (hits.size >= MAX_KEYS) hits.clear();
  hits.set(key, [...recent, now]);
  return false;
}
