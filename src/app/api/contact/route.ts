import { NextResponse } from "next/server";
import { verifyCaptchaChallenge } from "@/lib/captcha";
import { readJsonObject } from "@/lib/admin-api";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

const FIELDS = ["name", "email", "company", "phone", "service", "budget", "date", "slot", "message", "type"] as const;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const json = (data: unknown, status = 200, extra?: Record<string, string>) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store", ...extra } });

export async function POST(req: Request) {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return json({ ok: false, error: "Cross-site submission blocked." }, 403);
  }

  const ip = clientIp(req);
  const limit = checkRateLimit({ key: `contact:${ip}`, max: MAX_PER_WINDOW, windowMs: WINDOW_MS });
  if (!limit.allowed) {
    return json(
      { ok: false, error: "Too many requests. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(limit.retryAfterSec) }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonObject(req, 32_768);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof body.website === "string" && body.website.length > 0) return json({ ok: true });

  const captchaToken = typeof body.captchaToken === "string" ? body.captchaToken : "";
  const captchaAnswer = typeof body.captchaAnswer === "string" ? body.captchaAnswer : "";
  const captcha = verifyCaptchaChallenge(captchaToken, captchaAnswer);
  if (!captcha.ok) {
    return json({ ok: false, error: captcha.reason }, 422);
  }

  const data: Record<string, string> = {};
  for (const f of FIELDS) {
    const v = body[f];
    if (typeof v === "string" && v.trim()) data[f] = v.trim().slice(0, 3000);
  }

  if (!data.name || data.name.length < 2) {
    return json({ ok: false, error: "Please enter your full name." }, 422);
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return json({ ok: false, error: "Please enter a valid work email." }, 422);
  }
  if (data.phone && !/^[+\d\s()-]{7,20}$/.test(data.phone)) {
    return json({ ok: false, error: "Please enter a valid phone or WhatsApp number." }, 422);
  }

  const isDemo = data.type === "demo";
  if (isDemo && (!data.date || !data.slot)) {
    return json({ ok: false, error: "Please select a preferred date and time slot." }, 422);
  }
  if (!isDemo && (!data.message || data.message.length < 10)) {
    return json({ ok: false, error: "Please share a brief note about your project (at least 10 characters)." }, 422);
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    // No email provider configured — tell the client to fall back to the visitor's mail app.
    return json({ ok: false, fallback: true }, 200);
  }

  const rows = Object.entries(data)
    .filter(([k]) => k !== "type")
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666;text-transform:capitalize">${esc(k)}</td><td style="padding:6px 12px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Mitravya <onboarding@resend.dev>",
        to: [to],
        reply_to: data.email,
        subject: `${isDemo ? "New demo booking" : "New enquiry"} — ${data.name}${data.company ? ` (${data.company})` : ""}`,
        html: `<h2>${isDemo ? "Demo booking request" : "Website enquiry"}</h2><table>${rows}</table>`,
      }),
    });
    if (!res.ok) return json({ ok: false, fallback: true }, 200);
  } catch {
    return json({ ok: false, fallback: true }, 200);
  }

  return json({ ok: true });
}
