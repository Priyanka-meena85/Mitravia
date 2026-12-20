import test from "node:test";
import assert from "node:assert/strict";
import { createMemoryState } from "../src/lib/security-state-memory.ts";

test("rate limit allows up to max, then blocks with a retry time, then resets after the window", () => {
  let t = 1_000_000;
  const s = createMemoryState(() => t);
  const o = { key: "k", max: 3, windowMs: 60_000 };
  assert.equal(s.consumeRateLimit(o).allowed, true);
  assert.equal(s.consumeRateLimit(o).allowed, true);
  const third = s.consumeRateLimit(o);
  assert.equal(third.allowed, true);
  assert.equal(third.remaining, 0);
  const blocked = s.consumeRateLimit(o);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterSec, 60);
  t += 60_001;
  assert.equal(s.consumeRateLimit(o).allowed, true);
});

test("buckets are independent per key and can be reset", () => {
  const s = createMemoryState(() => 5);
  const a = { key: "a", max: 1, windowMs: 1000 };
  assert.equal(s.consumeRateLimit(a).allowed, true);
  assert.equal(s.consumeRateLimit(a).allowed, false);
  assert.equal(s.consumeRateLimit({ key: "b", max: 1, windowMs: 1000 }).allowed, true);
  s.resetRateLimit("a");
  assert.equal(s.consumeRateLimit(a).allowed, true);
});

test("consumeOnce lets only the first caller through until the token's own expiry", () => {
  let t = 100;
  const s = createMemoryState(() => t);
  assert.equal(s.consumeOnce("n1", 1000), true);
  assert.equal(s.consumeOnce("n1", 1000), false);
  assert.equal(s.consumeOnce("n2", 1000), true);
  t = 1001; // after expiry the record no longer blocks (the token itself is expired by then)
  assert.equal(s.consumeOnce("n1", 2000), true);
});
