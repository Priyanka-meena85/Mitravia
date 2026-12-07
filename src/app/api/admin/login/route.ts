import { NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { adminConfigured, createSession, SESSION_COOKIE, SESSION_TTL } from "@/lib/auth";
import { readJsonObject } from "@/lib/admin-api";
import { checkRateLimit, clearRateLimit, clientIp } from "@/lib/rate-limit";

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
  const ipLimit = checkRateLimit({ key: `login:${ip}`, max: MAX_ATTEMPTS, windowMs: WINDOW });
  if (!ipLimit.allowed) {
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
    return NextResponse.json(
      { error: "Incorrect username or password." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  clearRateLimit(`login:${ip}`);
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
