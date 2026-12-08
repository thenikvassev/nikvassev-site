export type RateLimitResult =
  | { ok: true }
  | { ok: false; retryAfterSeconds: number };

/**
 * Sliding-window counter kept in process memory.
 * On Vercel this applies per server instance, not across every instance.
 */
export function createRateLimiter() {
  const buckets = new Map<string, number[]>();

  function consume(
    bucket: string,
    now: number,
    limit: number,
    windowMs: number,
  ): RateLimitResult {
    const start = now - windowMs;
    const recent = (buckets.get(bucket) ?? []).filter((stamp) => stamp > start);

    if (recent.length >= limit) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((recent[0] + windowMs - now) / 1000),
      );
      buckets.set(bucket, recent);
      return { ok: false, retryAfterSeconds };
    }

    recent.push(now);
    buckets.set(bucket, recent);

    if (buckets.size > 5000) {
      const oldest = buckets.keys().next().value;
      if (oldest !== undefined) buckets.delete(oldest);
    }

    return { ok: true };
  }

  return { consume };
}

const shared = createRateLimiter();

export const consumeRateLimit = shared.consume;
