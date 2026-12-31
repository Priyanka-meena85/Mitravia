import "server-only";
import { timingSafeEqual } from "node:crypto";
import { sign, TTL_MS } from "./captcha-challenge";
import { consumeOnce } from "./security-state";

export { CaptchaConfigError, captchaSecretConfigured, createCaptchaChallenge } from "./captcha-challenge";

const MIN_FILL_MS = 2000;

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
