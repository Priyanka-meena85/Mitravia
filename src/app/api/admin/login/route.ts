import { NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { adminConfigured, createSession, SESSION_COOKIE, SESSION_TTL } from "@/lib/auth";
import { readJsonObject } from "@/lib/admin-api";
import { securityFailure } from "@/lib/security-errors";
import { checkRateLimit, clearRateLimit, clientIp } from "@/lib/rate-limit";
import { securityLog } from "@/lib/security-log";
import { verifyTotp } from "@/lib/totp";

const WINDOW = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export async function POST(req: Request) {
  if (!adminConfigured()) {
    return NextResponse.json(
      { error: "Admin is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SECRET (32+ chars)." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const ip = clientIp(req);
  let ipLimit;
  try {
    ipLimit = await checkRateLimit({ key: `login:${ip}`, max: MAX_ATTEMPTS, windowMs: WINDOW });
  } catch (e) {
    const res = securityFailure(e);
    if (res) return res;
    throw e;
  }
  if (!ipLimit.allowed) {
    securityLog("admin_login_rate_limited", { ip });
    return NextResponse.json(
      { error: "Too many attempts. Try again in 15 minutes." },
      {
        status: 429,
        headers: { "Retry-After": String(ipLimit.retryAfterSec), "Cache-Control": "no-store" },
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonObject(req, 8_192);
  } catch {
    return NextResponse.json({ error: "Invalid login payload." }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  const username = typeof body.username === "string" ? body.username.trim().slice(0, 120) : "";
  const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";
  const ok = same(username, process.env.ADMIN_USERNAME!) && same(password, process.env.ADMIN_PASSWORD!);

  if (!ok) {
    securityLog("admin_login_fail", { ip });
    return NextResponse.json(
      { error: "Incorrect username or password." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  // Second factor (optional but recommended): set ADMIN_TOTP_SECRET to a base32 secret from an authenticator app.
  const totpSecret = process.env.ADMIN_TOTP_SECRET;
  if (totpSecret) {
    const code = typeof body.code === "string" ? body.code.replace(/\s/g, "").slice(0, 8) : "";
    let valid = false;
    try {
      valid = verifyTotp(totpSecret, code);
    } catch {
      valid = false; // malformed secret: fail closed
    }
    if (!valid) {
      securityLog("admin_login_mfa_fail", { ip });
      return NextResponse.json(
        { error: "Enter the 6-digit code from your authenticator app.", needsCode: true },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }
  }

  securityLog("admin_login_ok", { ip });
  try {
    await clearRateLimit(`login:${ip}`);
  } catch {
    /* a failed reset only means the counter expires on its own; the login itself succeeded */
  }
  const res = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  res.cookies.set(SESSION_COOKIE, await createSession(username), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL,
  });
  return res;
}
