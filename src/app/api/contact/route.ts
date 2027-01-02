import { NextResponse } from "next/server";
import { verifyCaptchaChallenge } from "@/lib/captcha";
import { securityFailure } from "@/lib/security-errors";
import { readJsonObject } from "@/lib/admin-api";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";

const FIELDS = ["name", "email", "company", "phone", "service", "budget", "date", "slot", "timezone", "message", "type"] as const;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Backstop that does not depend on trusting a client address header.
const GLOBAL_WINDOW_MS = 60 * 60 * 1000;
const MAX_GLOBAL_PER_WINDOW = 120;

/**
 * Response contract (enquiry and demo share it):
 *   200 { ok:true,  status:"accepted" }                         mail provider accepted the message
 *   422 { ok:false, status:"invalid" | "captcha", error }       fix the form / fetch a new challenge
 *   429 { ok:false, status:"rate_limited", error }              Retry-After header set
 *   502 { ok:false, status:"delivery_failed", retryable:true,  draft:true, error }   provider rejected or timed out
 *   503 { ok:false, status:"unavailable",     retryable:false, draft:true, error }   email provider not configured
 *   503 { ok:false, status:"unavailable", code, retryable:true, error }              request controls unavailable
 * "accepted" means the provider took the message. Inbox delivery is verified separately in staging.
 */
const json = (data: unknown, status = 200, extra?: Record<string, string>) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store", ...extra } });

const DRAFT_HINT = "You can retry, or open an email draft and send it from your email app.";

async function providerErrorSummary(res: Response): Promise<string> {
  // Only the provider's own error name/message, never the submitted message or our credentials.
  try {
    const body = (await res.json()) as { name?: string; message?: string };
    return [body.name, body.message].filter(Boolean).join(": ").slice(0, 200);
  } catch {
    return "";
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** POST to the provider, retrying transient failures (network error, 429, 5xx) with exponential backoff: 0.4s, 0.8s. */
async function sendWithBackoff(url: string, init: Omit<RequestInit, "signal">, attempts = 3): Promise<Response> {
  let last: Response | undefined;
  for (let i = 0; i < attempts; i++) {
    if (i > 0) await sleep(400 * 2 ** (i - 1));
    try {
      last = await fetch(url, { ...init, signal: AbortSignal.timeout(2500) });
      if (last.ok || (last.status < 500 && last.status !== 429)) return last;
    } catch (e) {
      if (i === attempts - 1) throw e;
    }
  }
  return last as Response;
}

export async function POST(req: Request) {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return json({ ok: false, status: "invalid", error: "Cross-site submission blocked." }, 403);
  }

  try {
    const ip = clientIp(req);
    const [perIp, global] = await Promise.all([
      checkRateLimit({ key: `contact:${ip}`, max: MAX_PER_WINDOW, windowMs: WINDOW_MS }),
      checkRateLimit({ key: "contact:global", max: MAX_GLOBAL_PER_WINDOW, windowMs: GLOBAL_WINDOW_MS }),
    ]);
    const limit = !perIp.allowed ? perIp : global;
    if (!limit.allowed) {
      return json(
        { ok: false, status: "rate_limited", error: "Too many requests. Please wait a few minutes and try again." },
        429,
        { "Retry-After": String(limit.retryAfterSec) }
      );
    }
  } catch (e) {
    const res = securityFailure(e);
    if (res) return res;
    throw e;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonObject(req, 32_768);
  } catch {
    return json({ ok: false, status: "invalid", error: "Invalid request." }, 400);
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof body.website === "string" && body.website.length > 0) return json({ ok: true, status: "accepted" });

  const data: Record<string, string> = {};
  for (const f of FIELDS) {
    const v = body[f];
    if (typeof v === "string" && v.trim()) data[f] = v.trim().slice(0, 3000);
  }

  // Validate the form before the one-time challenge is consumed, so a typo does not burn it.
  if (!data.name || data.name.length < 2) {
    return json({ ok: false, status: "invalid", field: "name", error: "Please enter your full name." }, 422);
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return json({ ok: false, status: "invalid", field: "email", error: "Please enter a valid work email." }, 422);
  }
  if (data.phone && !/^[+\d\s()-]{7,20}$/.test(data.phone)) {
    return json({ ok: false, status: "invalid", field: "phone", error: "Please enter a valid phone number." }, 422);
  }

  const isDemo = data.type === "demo";
  if (isDemo && (!data.date || !data.slot)) {
    return json({ ok: false, status: "invalid", field: "date", error: "Please select a preferred date and time slot." }, 422);
  }
  if (!isDemo && (!data.message || data.message.length < 10)) {
    return json({ ok: false, status: "invalid", field: "message", error: "Please share a brief note about your project (at least 10 characters)." }, 422);
  }

  const captchaToken = typeof body.captchaToken === "string" ? body.captchaToken : "";
  const captchaAnswer = typeof body.captchaAnswer === "string" ? body.captchaAnswer : "";
  try {
    const captcha = await verifyCaptchaChallenge(captchaToken, captchaAnswer);
    if (!captcha.ok) return json({ ok: false, status: "captcha", error: captcha.reason }, 422);
  } catch (e) {
    const res = securityFailure(e);
    if (res) return res;
    throw e;
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error("[contact] Email provider not configured (RESEND_API_KEY / CONTACT_TO_EMAIL).");
    return json(
      { ok: false, status: "unavailable", retryable: false, draft: true, error: `We can't send messages from the website right now. ${DRAFT_HINT}` },
      503
    );
  }

  const rows = Object.entries(data)
    .filter(([k]) => k !== "type")
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666;text-transform:capitalize">${esc(k)}</td><td style="padding:6px 12px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const failed = (detail: string) => {
    console.error(`[contact] Email provider did not accept the message. ${detail}`.trim());
    return json(
      { ok: false, status: "delivery_failed", retryable: true, draft: true, error: `We couldn't send your message just now. ${DRAFT_HINT}` },
      502
    );
  };

  try {
    const res = await sendWithBackoff("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Mitravya <onboarding@resend.dev>",
        to: [to],
        reply_to: data.email,
        subject: `${isDemo ? "New demo booking" : "New enquiry"} — ${data.name}${data.company ? ` (${data.company})` : ""}`,
        html: `<h2>${isDemo ? "Demo booking request" : "Website enquiry"}</h2><table>${rows}</table>`,
      }),
    });
    if (!res.ok) return failed(`HTTP ${res.status} ${await providerErrorSummary(res)}`);
  } catch (e) {
    const err = e as { name?: string };
    return failed(err?.name === "TimeoutError" || err?.name === "AbortError" ? "Request timed out." : `Network error (${err?.name ?? "Error"}).`);
  }

  return json({ ok: true, status: "accepted" });
}
