import "server-only";
import { createHmac, randomBytes, randomInt } from "node:crypto";

/**
 * Creating a challenge needs no database, so it lives apart from verification (captcha.ts).
 * That keeps /api/captcha small and fast even on a cold start.
 */
export const TTL_MS = 15 * 60 * 1000;
const MIN_SECRET_LENGTH = 16;

/** Thrown when no deployment-supplied challenge secret is available in production. */
export class CaptchaConfigError extends Error {
  constructor() {
    super("CAPTCHA_SECRET (or ADMIN_SECRET) is not set.");
    this.name = "CaptchaConfigError";
  }
}

const g = globalThis as typeof globalThis & { _mvDevCaptchaSecret?: string };

/**
 * The same function signs (issuing) and verifies (submission), so both always use one configuration.
 * There is no repository-defined fallback: production needs CAPTCHA_SECRET or ADMIN_SECRET.
 * Outside production a random per-process secret is generated so local development just works.
 */
function getSecret(): string {
  const configured = process.env.CAPTCHA_SECRET || process.env.ADMIN_SECRET;
  if (configured && configured.length >= MIN_SECRET_LENGTH) return configured;
  if (process.env.NODE_ENV === "production") throw new CaptchaConfigError();
  return (g._mvDevCaptchaSecret ??= randomBytes(32).toString("hex"));
}

export function captchaSecretConfigured(): boolean {
  const configured = process.env.CAPTCHA_SECRET || process.env.ADMIN_SECRET;
  return Boolean(configured && configured.length >= MIN_SECRET_LENGTH);
}

export function sign(payload: string, answer: string) {
  return createHmac("sha256", getSecret()).update(`${payload}:${answer}`).digest("base64url");
}

export function createCaptchaChallenge() {
  const a = randomInt(2, 13);
  const b = randomInt(1, 10);
  const iat = Date.now();
  const exp = iat + TTL_MS;
  const nonce = randomBytes(12).toString("base64url");
  const payload = Buffer.from(`${iat}.${exp}.${nonce}`).toString("base64url");
  const sig = sign(payload, String(a + b));
  return {
    question: `What is ${a} + ${b}?`,
    token: `${payload}.${sig}`,
  };
}
