import test from "node:test";
import assert from "node:assert/strict";
import { totpAt, verifyTotp } from "../src/lib/totp.ts";

// RFC 6238 test secret "12345678901234567890" in base32.
const SECRET = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";

test("TOTP matches the RFC 6238 SHA-1 vector (time 59s -> 287082)", () => {
  assert.equal(totpAt(SECRET, 59_000, 30, 6), "287082");
});

test("verifyTotp accepts current and adjacent step, rejects others", () => {
  const now = 1_700_000_000_000;
  assert.ok(verifyTotp(SECRET, totpAt(SECRET, now), now));
  assert.ok(verifyTotp(SECRET, totpAt(SECRET, now - 30_000), now));
  assert.ok(!verifyTotp(SECRET, totpAt(SECRET, now - 120_000), now));
  assert.ok(!verifyTotp(SECRET, "abcdef", now));
});
