import "server-only";
import { NextResponse } from "next/server";
import { CaptchaConfigError } from "./captcha";
import { SecurityStateError } from "./security-state";

/**
 * Maps infrastructure failures of the request controls to one stable, retryable response shape:
 *   { ok: false, status: "unavailable", code, retryable, error }
 * Returns null for any other error so the caller can rethrow it.
 * Secrets, driver messages and challenge data are never included.
 */
export function securityFailure(e: unknown): NextResponse | null {
  if (e instanceof CaptchaConfigError) {
    console.error("[captcha] No challenge secret configured. Set CAPTCHA_SECRET (16+ chars) or ADMIN_SECRET.");
    return NextResponse.json(
      { ok: false, status: "unavailable", code: "captcha_unavailable", retryable: true, error: "Human verification is temporarily unavailable. Please try again shortly." },
      { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "60" } }
    );
  }
  if (e instanceof SecurityStateError) {
    return NextResponse.json(
      { ok: false, status: "unavailable", code: "controls_unavailable", retryable: true, error: "This service is temporarily unavailable. Please try again in a few minutes." },
      { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "30" } }
    );
  }
  return null;
}
