type Bucket = number[];

const buckets = new Map<string, Bucket>();

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now: number,
): { ok: true } | { ok: false; retryAfterSeconds: number } {
  const recent = (buckets.get(key) ?? []).filter((at) => now - at < windowMs);
  if (recent.length >= limit) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((recent[0] + windowMs - now) / 1000),
    );
    buckets.set(key, recent);
    return { ok: false, retryAfterSeconds };
  }
  recent.push(now);
  buckets.set(key, recent);
  return { ok: true };
}

export function resetRateLimits() {
  buckets.clear();
}
