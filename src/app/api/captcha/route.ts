import { NextResponse } from "next/server";
import { CaptchaConfigError, createCaptchaChallenge } from "@/lib/captcha-challenge";
import { clientIp } from "@/lib/client-ip";
import { createMemoryState } from "@/lib/security-state-memory";

export const dynamic = "force-dynamic";

/**
 * Issuing a question must be instant, so it never touches the database. The per-visitor cap here is
 * per server instance; the shared limits and the one-time token check run when a form is submitted.
 */
const limiter = createMemoryState();

/**
 * 200 { question, token }
 * 429 { ok:false, status:"rate_limited", error }
 * 503 { ok:false, status:"unavailable", code, retryable, error }   (no challenge secret configured)
 */
export async function GET(req: Request) {
  const limit = limiter.consumeRateLimit({ key: `captcha:${clientIp(req)}`, max: 60, windowMs: 10 * 60 * 1000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, status: "rate_limited", error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": String(limit.retryAfterSec) } }
    );
  }
  try {
    return NextResponse.json(createCaptchaChallenge(), { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch (e) {
    if (!(e instanceof CaptchaConfigError)) throw e;
    console.error("[captcha] No challenge secret configured. Set CAPTCHA_SECRET (16+ chars) or ADMIN_SECRET.");
    return NextResponse.json(
      { ok: false, status: "unavailable", code: "captcha_unavailable", retryable: true, error: "Human verification is temporarily unavailable. Please try again shortly." },
      { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "60" } }
    );
  }
}
