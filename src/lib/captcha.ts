import "server-only";
import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { consumeOnce } from "./security-state";

const TTL_MS = 15 * 60 * 1000;
const MIN_FILL_MS = 2000;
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

function sign(payload: string, answer: string) {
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

/**
 * Every well-formed attempt consumes the token (atomically, in the shared store, until its own expiry),
 * so a wrong answer cannot be retried against the same challenge. The browser fetches a new one.
 * May throw SecurityStateError (store down) or CaptchaConfigError (no secret); callers map both to a 503.
 */
export async function verifyCaptchaChallenge(token: string, answer: string): Promise<{ ok: true } | { ok: false; reason: string }> {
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
  if (!Number.isFinite(iat) || !Number.isFinite(exp) || !nonce || now > exp || exp - iat > TTL_MS + 1000) {
    return { ok: false, reason: "Verification expired. Please refresh and try again." };
  }
  if (now - iat < MIN_FILL_MS) {
    return { ok: false, reason: "Submission was too fast. Please wait a moment and try again." };
  }

  const expectedSig = sign(payload, cleanAnswer);
  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  const signatureOk = a.length === b.length && timingSafeEqual(a, b);

  if (!(await consumeOnce(`captcha:${nonce}`, exp))) {
    return { ok: false, reason: "Verification already used. Please refresh and try again." };
  }
  if (!signatureOk) return { ok: false, reason: "Incorrect verification answer. Please try again." };
  return { ok: true };
}
