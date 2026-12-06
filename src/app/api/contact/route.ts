import { NextResponse } from "next/server";
import { verifyCaptchaChallenge } from "@/lib/captcha";

const FIELDS = ["name", "email", "company", "phone", "service", "budget", "date", "slot", "message", "type"] as const;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

export async function POST(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : req.headers.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof body.website === "string" && body.website.length > 0) return NextResponse.json({ ok: true });

  const captchaToken = typeof body.captchaToken === "string" ? body.captchaToken : "";
  const captchaAnswer = typeof body.captchaAnswer === "string" ? body.captchaAnswer : "";
  const captcha = verifyCaptchaChallenge(captchaToken, captchaAnswer);
  if (!captcha.ok) {
    return NextResponse.json({ ok: false, error: captcha.reason }, { status: 422 });
  }

  const data: Record<string, string> = {};
  for (const f of FIELDS) {
    const v = body[f];
    if (typeof v === "string" && v.trim()) data[f] = v.trim().slice(0, 3000);
  }

  if (!data.name || data.name.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your full name." }, { status: 422 });
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid work email." }, { status: 422 });
  }
  if (data.phone && !/^[+\d\s()-]{7,20}$/.test(data.phone)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid phone or WhatsApp number." }, { status: 422 });
  }

  const isDemo = data.type === "demo";
  if (isDemo && (!data.date || !data.slot)) {
    return NextResponse.json({ ok: false, error: "Please select a preferred date and time slot." }, { status: 422 });
  }
  if (!isDemo && (!data.message || data.message.length < 10)) {
    return NextResponse.json({ ok: false, error: "Please share a brief note about your project (at least 10 characters)." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    // No email provider configured — tell the client to fall back to the visitor's mail app.
    return NextResponse.json({ ok: false, fallback: true }, { status: 200 });
  }

  const rows = Object.entries(data)
    .filter(([k]) => k !== "type")
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666;text-transform:capitalize">${esc(k)}</td><td style="padding:6px 12px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Mitravia <onboarding@resend.dev>",
      to: [to],
      reply_to: data.email,
      subject: `${isDemo ? "New demo booking" : "New enquiry"} — ${data.name}${data.company ? ` (${data.company})` : ""}`,
      html: `<h2>${isDemo ? "Demo booking request" : "Website enquiry"}</h2><table>${rows}</table>`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ ok: false, fallback: true }, { status: 200 });
  }
  return NextResponse.json({ ok: true });
}
