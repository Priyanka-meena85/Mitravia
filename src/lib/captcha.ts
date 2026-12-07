import "server-only";
import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

const TTL_MS = 15 * 60 * 1000;
const MIN_FILL_MS = 2000;
const MAX_USED_NONCES = 5000;
const usedNonces = new Map<string, number>();

function getSecret() {
  return process.env.CAPTCHA_SECRET || process.env.ADMIN_SECRET || "mitravia-server-captcha-key";
}

function sign(payload: string, answer: string) {
  return createHmac("sha256", getSecret()).update(`${payload}:${answer}`).digest("base64url");
}

function pruneNonces(now: number) {
  if (usedNonces.size < MAX_USED_NONCES) return;
  for (const [k, exp] of usedNonces) {
    if (exp <= now) usedNonces.delete(k);
  }
  if (usedNonces.size >= MAX_USED_NONCES) usedNonces.clear();
}

export function createCaptchaChallenge() {
  const a = randomInt(2, 13);
  const b = randomInt(1, 10);
  const iat = Date.now();
  const exp = iat + TTL_MS;
  const nonce = randomBytes(8).toString("base64url");
  const payload = Buffer.from(`${iat}.${exp}.${nonce}`).toString("base64url");
  const sig = sign(payload, String(a + b));
  return {
    question: `What is ${a} + ${b}?`,
    token: `${payload}.${sig}`,
  };
}

export function verifyCaptchaChallenge(token: string, answer: string): { ok: true } | { ok: false; reason: string } {
  const cleanAnswer = answer.trim();
  if (!token || !cleanAnswer || !/^\d{1,3}$/.test(cleanAnswer)) {
    return { ok: false, reason: "Please enter the human verification answer." };
  }

  const parts = token.split(".");
  if (parts.length !== 2) return { ok: false, reason: "Verification expired. Please refresh and try again." };

  const [payload, providedSig] = parts;
  let decoded = "";
  try {
    decoded = Buffer.from(payload, "base64url").toString("utf8");
  } catch {
    return { ok: false, reason: "Invalid verification token." };
  }

  const [iatStr, expStr, nonce] = decoded.split(".");
  const iat = Number(iatStr);
  const exp = Number(expStr);
  const now = Date.now();
  if (!Number.isFinite(iat) || !Number.isFinite(exp) || !nonce || now > exp) {
    return { ok: false, reason: "Verification expired. Please refresh and try again." };
  }
  if (now - iat < MIN_FILL_MS) {
    return { ok: false, reason: "Submission was too fast. Please wait a moment and try again." };
  }
  if (usedNonces.has(nonce)) {
    return { ok: false, reason: "Verification already used. Please refresh and try again." };
  }

  const expectedSig = sign(payload, cleanAnswer);
  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false, reason: "Incorrect verification answer. Please try again." };
  }

  pruneNonces(now);
  usedNonces.set(nonce, exp);
  return { ok: true };
}
