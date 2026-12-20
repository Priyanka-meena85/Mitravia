/**
 * Process-local implementation of the security state (rate-limit counters and one-time tokens).
 * Used for local development and for explicitly single-process deployments. It is intentionally
 * free of server-only imports so it can be unit-tested with `node --test`.
 */
export type RateResult = { allowed: boolean; remaining: number; retryAfterSec: number };

type Bucket = { count: number; resetAt: number };

const MAX_ENTRIES = 5000;

export function createMemoryState(now: () => number = Date.now) {
  const buckets = new Map<string, Bucket>();
  const once = new Map<string, number>();

  const prune = (map: Map<string, { resetAt: number } | number>) => {
    if (map.size < MAX_ENTRIES) return;
    const t = now();
    for (const [k, v] of map) {
      const exp = typeof v === "number" ? v : v.resetAt;
      if (exp <= t) map.delete(k);
    }
    // Still full of live entries: drop the oldest half rather than everything, so an attacker
    // cannot flush legitimate counters just by filling the map.
    if (map.size >= MAX_ENTRIES) {
      let i = 0;
      for (const k of map.keys()) {
        map.delete(k);
        if (++i >= MAX_ENTRIES / 2) break;
      }
    }
  };

  return {
    consumeRateLimit(opts: { key: string; max: number; windowMs: number }): RateResult {
      const t = now();
      prune(buckets);
      const current = buckets.get(opts.key);
      if (!current || current.resetAt <= t) {
        buckets.set(opts.key, { count: 1, resetAt: t + opts.windowMs });
        return { allowed: true, remaining: opts.max - 1, retryAfterSec: 0 };
      }
      if (current.count >= opts.max) {
        return { allowed: false, remaining: 0, retryAfterSec: Math.max(1, Math.ceil((current.resetAt - t) / 1000)) };
      }
      current.count += 1;
      return { allowed: true, remaining: opts.max - current.count, retryAfterSec: 0 };
    },
    resetRateLimit(key: string) {
      buckets.delete(key);
    },
    /** Returns true only for the first caller. The entry lives until `expiresAtMs`. */
    consumeOnce(key: string, expiresAtMs: number): boolean {
      const t = now();
      prune(once);
      const existing = once.get(key);
      if (existing !== undefined && existing > t) return false;
      once.set(key, expiresAtMs);
      return true;
    },
  };
}
