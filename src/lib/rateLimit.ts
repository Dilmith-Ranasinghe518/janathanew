// Simple fixed-window rate limiter kept in memory (per server instance).

interface Bucket {
  count: number;
  windowStart: number;
}

const buckets = new Map<string, Bucket>();

/**
 * Records a hit for `key` and reports whether it is still within `limit` hits per `windowMs`.
 */
export function rateLimit(key: string, limit: number, windowMs: number): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now - bucket.windowStart >= windowMs) {
    buckets.set(key, { count: 1, windowStart: now });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  bucket.count += 1;
  const retryAfterSeconds = Math.ceil((bucket.windowStart + windowMs - now) / 1000);
  return { allowed: bucket.count <= limit, retryAfterSeconds };
}

/** Clears the counter for `key` (e.g. after a successful login). */
export function resetRateLimit(key: string) {
  buckets.delete(key);
}

// Periodically drop stale buckets so memory doesn't grow unbounded
const CLEANUP_INTERVAL_MS = 10 * 60 * 1000;
const MAX_WINDOW_MS = 60 * 60 * 1000;
const timer = setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of buckets) {
    if (now - bucket.windowStart > MAX_WINDOW_MS) buckets.delete(key);
  }
}, CLEANUP_INTERVAL_MS);
timer.unref?.();
