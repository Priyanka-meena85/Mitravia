import "server-only";
import { createMemoryState, type RateResult } from "./security-state-memory";

/**
 * Shared, expiring state for request limits and one-time challenge tokens.
 *
 *  - MONGODB_URI set  -> MongoDB (atomic upserts, TTL index). Correct across workers and restarts.
 *  - no MONGODB_URI   -> process-local memory, allowed only outside production or when the operator
 *                        opts in with ALLOW_LOCAL_SECURITY_STATE=1 (single-process hosting).
 *  - production, neither -> "unavailable": protected operations answer with a retryable 503 instead
 *                        of silently running without controls.
 */
export class SecurityStateError extends Error {
  constructor(
    message: string,
    readonly kind: "unavailable" | "not-configured" = "unavailable"
  ) {
    super(message);
    this.name = "SecurityStateError";
  }
}

export type SecurityBackend = "mongodb" | "memory" | "unavailable";

export function securityBackend(): SecurityBackend {
  if (process.env.MONGODB_URI) return "mongodb";
  if (process.env.NODE_ENV !== "production" || process.env.ALLOW_LOCAL_SECURITY_STATE === "1") return "memory";
  return "unavailable";
}

const g = globalThis as typeof globalThis & { _mvSecMemory?: ReturnType<typeof createMemoryState>; _mvSecIndex?: Promise<void> };
const memory = () => (g._mvSecMemory ??= createMemoryState());

const COLLECTION = "security_state";
type Doc = { _id: string; count?: number; resetAt?: number; expireAt: Date };

async function collection() {
  const { getMongoDb } = await import("./db/mongo-store");
  const col = (await getMongoDb()).collection<Doc>(COLLECTION);
  // One-time TTL index so expired counters and tokens are removed by MongoDB itself.
  g._mvSecIndex ??= col.createIndex({ expireAt: 1 }, { expireAfterSeconds: 0 }).then(
    () => undefined,
    () => {
      g._mvSecIndex = undefined; // retry on the next call
    }
  );
  await g._mvSecIndex;
  return col;
}

/** Log only the error class and code. Messages from drivers can contain hostnames or URIs. */
function fail(op: string, e: unknown): never {
  const err = e as { name?: string; code?: string | number };
  console.error(`[security-state] ${op} failed: ${err?.name ?? "Error"}${err?.code ? ` (${err.code})` : ""}`);
  throw new SecurityStateError("Security state store unavailable.");
}

function requireBackend(): "mongodb" | "memory" {
  const b = securityBackend();
  if (b === "unavailable") {
    console.error("[security-state] No shared store: set MONGODB_URI (or ALLOW_LOCAL_SECURITY_STATE=1 for a single-process host).");
    throw new SecurityStateError("Security state store is not configured.", "not-configured");
  }
  return b;
}

/** Atomically counts one hit in a fixed window. */
export async function consumeRateLimit(opts: { key: string; max: number; windowMs: number }): Promise<RateResult> {
  if (requireBackend() === "memory") return memory().consumeRateLimit(opts);

  const run = async (): Promise<RateResult> => {
    const now = Date.now();
    const col = await collection();
    const doc = await col.findOneAndUpdate(
      { _id: `rl:${opts.key}` },
      [
        {
          $set: {
            // Within the window: keep resetAt and add one. Otherwise start a new window.
            count: { $cond: [{ $gt: [{ $ifNull: ["$resetAt", 0] }, now] }, { $add: [{ $ifNull: ["$count", 0] }, 1] }, 1] },
            resetAt: { $cond: [{ $gt: [{ $ifNull: ["$resetAt", 0] }, now] }, "$resetAt", now + opts.windowMs] },
          },
        },
        { $set: { expireAt: { $toDate: "$resetAt" } } },
      ],
      { upsert: true, returnDocument: "after", maxTimeMS: 3000 }
    );
    const count = doc?.count ?? 1;
    const resetAt = doc?.resetAt ?? now + opts.windowMs;
    if (count > opts.max) {
      return { allowed: false, remaining: 0, retryAfterSec: Math.max(1, Math.ceil((resetAt - now) / 1000)) };
    }
    return { allowed: true, remaining: opts.max - count, retryAfterSec: 0 };
  };

  try {
    return await run();
  } catch (e) {
    // Two first requests can race on the upsert; the loser gets a duplicate-key error. Retry once.
    if ((e as { code?: number }).code === 11000) {
      try {
        return await run();
      } catch (e2) {
        return fail("rate-limit", e2);
      }
    }
    return fail("rate-limit", e);
  }
}

export async function resetRateLimit(key: string): Promise<void> {
  if (requireBackend() === "memory") return memory().resetRateLimit(key);
  try {
    await (await collection()).deleteOne({ _id: `rl:${key}` });
  } catch (e) {
    fail("rate-limit-reset", e);
  }
}

/** Atomic "first use wins". The record keeps the token's own expiry so it cannot be replayed before then. */
export async function consumeOnce(key: string, expiresAtMs: number): Promise<boolean> {
  if (requireBackend() === "memory") return memory().consumeOnce(key, expiresAtMs);
  try {
    await (await collection()).insertOne({ _id: `once:${key}`, expireAt: new Date(expiresAtMs) });
    return true;
  } catch (e) {
    if ((e as { code?: number }).code === 11000) return false;
    return fail("consume-once", e);
  }
}
