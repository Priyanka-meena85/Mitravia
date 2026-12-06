import { NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { adminConfigured, createSession, SESSION_COOKIE, SESSION_TTL } from "@/lib/auth";

const attempts = new Map<string, { n: number; until: number }>();
const WINDOW = 15 * 60 * 1000;
const MAX = 5;

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export async function POST(req: Request) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: "Admin is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SECRET (32+ chars)." }, { status: 503 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const rec = attempts.get(ip);
  if (rec && rec.n >= MAX && rec.until > Date.now()) {
    return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }

  const body = await req.json().catch(() => ({}));
  const username = typeof body.username === "string" ? body.username : "";
  const password = typeof body.password === "string" ? body.password : "";
  const ok = same(username, process.env.ADMIN_USERNAME!) && same(password, process.env.ADMIN_PASSWORD!);

  if (!ok) {
    const n = rec && rec.until > Date.now() ? rec.n + 1 : 1;
    attempts.set(ip, { n, until: Date.now() + WINDOW });
    return NextResponse.json({ error: "Incorrect username or password." }, { status: 401 });
  }

  attempts.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSession(username), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL,
  });
  return res;
}
