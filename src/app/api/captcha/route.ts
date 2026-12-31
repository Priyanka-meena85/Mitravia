import { NextResponse } from "next/server";
import { createCaptchaChallenge } from "@/lib/captcha";
import { securityFailure } from "@/lib/security-errors";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

/**
 * 200 { question, token }
 * 503 { ok:false, status:"unavailable", code, retryable, error }   (no challenge secret configured)
 */
export async function GET(req: Request) {
  try {
    // Backpressure: challenges are cheap but not free; cap how fast one visitor can ask for them.
    const limit = await checkRateLimit({ key: `captcha:${clientIp(req)}`, max: 60, windowMs: 10 * 60 * 1000 });
    if (!limit.allowed) {
      return NextResponse.json(
        { ok: false, status: "rate_limited", error: "Too many requests. Please wait a few minutes and try again." },
        { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": String(limit.retryAfterSec) } }
      );
    }
    return NextResponse.json(createCaptchaChallenge(), { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch (e) {
    const res = securityFailure(e);
    if (res) return res;
    throw e;
  }
}
