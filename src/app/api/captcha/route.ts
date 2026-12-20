import { NextResponse } from "next/server";
import { createCaptchaChallenge } from "@/lib/captcha";
import { securityFailure } from "@/lib/security-errors";

export const dynamic = "force-dynamic";

/**
 * 200 { question, token }
 * 503 { ok:false, status:"unavailable", code, retryable, error }   (no challenge secret configured)
 */
export function GET() {
  try {
    return NextResponse.json(createCaptchaChallenge(), { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch (e) {
    const res = securityFailure(e);
    if (res) return res;
    throw e;
  }
}
