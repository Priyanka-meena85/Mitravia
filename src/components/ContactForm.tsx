"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Loader2, Mail, RotateCw, ShieldCheck } from "@/components/Icons";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/** "quick" is the short home page form: name, email and message only. It is sent as a normal enquiry. */
type Mode = "demo" | "contact" | "quick";
type Status = "idle" | "sending" | "sent" | "error" | "draft";
type CaptchaState = "loading" | "ready" | "error";
type Challenge = { question: string; token: string };

const budgets = ["Under $1,500", "$1,500 – $5,000", "$5,000 – $15,000", "$15,000+", "Not sure yet"];
// Call windows are in India time (IST, UTC+5:30). The visitor sees them converted to their own time zone.
const SLOT_DEFS = [
  { name: "Morning", from: 10, to: 13 },
  { name: "Afternoon", from: 13, to: 17 },
  { name: "Evening", from: 17, to: 20 },
];
const ist = (h: number) => `${h % 12 === 0 ? 12 : h % 12}${h < 12 ? "am" : "pm"}`;
function slotLabel(s: (typeof SLOT_DEFS)[number], tz: string) {
  const base = `${s.name} (${ist(s.from)} – ${ist(s.to)} IST)`;
  if (!tz || tz === "Asia/Kolkata" || tz === "Asia/Calcutta") return base;
  try {
    const d = new Date();
    const at = (h: number) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), h - 5, -30));
    const f = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz });
    return `${base} = ${f.format(at(s.from))} – ${f.format(at(s.to))} your time`;
  } catch {
    return base;
  }
}

const isChallenge = (v: unknown): v is Challenge =>
  !!v && typeof v === "object" && typeof (v as Challenge).question === "string" && typeof (v as Challenge).token === "string" && (v as Challenge).token.length > 0;

/** Builds the manual-email fallback. The visitor opens it themselves and must press Send in their mail app. */
function buildDraft(mode: Mode, data: Record<string, string>) {
  const subject = mode === "demo" ? `Demo request from ${data.name || "website visitor"}` : `Enquiry from ${data.name || "website visitor"}`;
  const body = Object.entries(data)
    .filter(([k, v]) => v && !["website", "captchaAnswer", "captchaToken", "type"].includes(k))
    .map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`)
    .join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

type Errors = Partial<Record<"name" | "email" | "phone" | "date" | "slot" | "message", string>>;

function validate(d: Record<string, string>, mode: Mode): Errors {
  const e: Errors = {};
  if (!d.name || d.name.trim().length < 2) e.name = "Please enter your full name (at least 2 letters).";
  if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Enter a valid email, like name@company.com.";
  if (d.phone && !/^[+\d\s()-]{7,20}$/.test(d.phone.trim())) e.phone = "Phone should have 7 to 20 digits, for example +91 98765 43210.";
  if (mode === "demo") {
    if (!d.date) e.date = "Pick a preferred date.";
    if (!d.slot) e.slot = "Pick a time slot.";
  } else if (!d.message || d.message.trim().length < 10) {
    e.message = "Tell us a little more: at least 10 characters.";
  }
  return e;
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return msg ? <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs text-red-400">{msg}</p> : null;
}

export default function ContactForm({ mode = "contact" }: { mode?: Mode }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [draftHref, setDraftHref] = useState("");
  const [captcha, setCaptcha] = useState<Challenge | null>(null);
  const [captchaState, setCaptchaState] = useState<CaptchaState>("loading");
  const [captchaError, setCaptchaError] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const latestRequest = useRef(0);
  const [tz, setTz] = useState("");
  useEffect(() => {
    try { setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || ""); } catch { /* keep IST labels */ }
  }, []);
  const rootRef = useRef<HTMLDivElement>(null);
  const today = new Date().toISOString().slice(0, 10);

  const loadCaptcha = useCallback(async () => {
    // Only the most recent request may update the UI; slower, older responses are ignored.
    const id = ++latestRequest.current;
    setCaptchaState("loading");
    setCaptchaError("");
    setCaptcha(null);
    setCaptchaAnswer("");
    try {
      const res = await fetch("/api/captcha", { cache: "no-store" });
      let body: unknown = null;
      try {
        body = await res.json();
      } catch {
        /* handled below as an invalid body */
      }
      if (id !== latestRequest.current) return;
      if (res.ok && isChallenge(body)) {
        setCaptcha(body);
        setCaptchaState("ready");
        return;
      }
      const msg = body && typeof body === "object" && typeof (body as { error?: unknown }).error === "string" ? (body as { error: string }).error : "";
      throw new Error(msg || "Verification could not be loaded.");
    } catch (err) {
      if (id !== latestRequest.current) return;
      setCaptcha(null);
      setCaptchaAnswer("");
      setCaptchaState("error");
      setCaptchaError(err instanceof TypeError ? "Couldn't reach the server. Check your connection and retry." : err instanceof Error ? err.message : "Verification could not be loaded.");
    }
  }, []);

  useEffect(() => {
    if (mode !== "quick" || !rootRef.current) {
      loadCaptcha();
      return;
    }
    // On the home page the form is far down, so ask for a question only when a visitor gets close to it.
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        obs.disconnect();
        loadCaptcha();
      },
      { rootMargin: "800px" }
    );
    obs.observe(rootRef.current);
    return () => obs.disconnect();
  }, [loadCaptcha, mode]);

  function checkField(form: HTMLFormElement, field: keyof Errors) {
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next = validate(data, mode)[field];
    setErrors((cur) => ({ ...cur, [field]: next }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found = validate(data, mode);
    setErrors(found);
    const first = (Object.keys(found) as (keyof Errors)[])[0];
    if (first) {
      setStatus("error");
      setError("Please fix the highlighted fields.");
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if (captchaState !== "ready" || !captcha?.token) {
      setStatus("error");
      setError(captchaState === "loading" ? "Human verification is still loading. Please wait a moment." : "Human verification isn't available. Use the retry button in the anti-spam box.");
      return;
    }

    setStatus("sending");
    setError("");
    setDraftHref("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          type: mode === "demo" ? "demo" : "contact",
          captchaToken: captcha.token,
          captchaAnswer: captchaAnswer.trim(),
        }),
      });
      let json: { ok?: boolean; status?: string; draft?: boolean; error?: string; field?: string } = {};
      try {
        json = await res.json();
      } catch {
        /* non-JSON reply: treated as a generic failure below */
      }

      if (res.ok && json.ok && json.status === "accepted") {
        setStatus("sent");
        form.reset();
        loadCaptcha();
        return;
      }

      // The challenge is single-use whatever happened, so always fetch a new one. Form values are kept.
      loadCaptcha();
      if (json.draft) {
        setDraftHref(buildDraft(mode, data));
        setError(json.error || "We couldn't send your message automatically.");
        setStatus("draft");
        return;
      }
      if (json.field && ["name", "email", "phone", "date", "slot", "message"].includes(json.field)) {
        setErrors({ [json.field]: json.error || "Please check this field." });
        (form.elements.namedItem(json.field) as HTMLElement | null)?.focus();
      }
      setError(json.error || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      loadCaptcha();
      setError("Couldn't reach the server. Your details are still here. Check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <div ref={rootRef} className="ring-gradient relative overflow-hidden rounded-[2rem] bg-ink-2 p-6 sm:p-10">
      <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet/20 blur-[90px]" />
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <CheckCircle2 className="h-14 w-14 text-cyan" />
            <h3 className="mt-6 text-3xl font-semibold text-white">
              {mode === "demo" ? "Demo request submitted" : "Message submitted"}
            </h3>
            <p className="mt-3 max-w-sm text-fog">
              Thank you! Your request was accepted for delivery and we reply within one business day. For anything urgent, email us directly via Gmail or your mail app.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={site.gmailHref} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <Mail className="h-4 w-4" /> Open in Gmail <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a href={site.emailHref} className="btn-ghost">Mail app</a>
              <button type="button" onClick={() => setStatus("idle")} className="btn-ghost">Send another</button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="name">Full name *</label>
              <input className="field" id="name" aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "name-err" : undefined} onBlur={(e) => checkField(e.currentTarget.form!, "name")} name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Your name" />
              <FieldError id="name" msg={errors.name} />
            </div>
            <div>
              <label className="label" htmlFor="email">Work email *</label>
              <input className="field" id="email" aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "email-err" : undefined} onBlur={(e) => checkField(e.currentTarget.form!, "email")} name="email" type="email" required maxLength={150} autoComplete="email" placeholder="you@company.com" />
              <FieldError id="email" msg={errors.email} />
            </div>
            {mode !== "quick" && (<>
            <div>
              <label className="label" htmlFor="company">Company</label>
              <input className="field" id="company" name="company" maxLength={120} autoComplete="organization" placeholder="Company or project" />
            </div>
            <div>
              <label className="label" htmlFor="phone">Phone (optional)</label>
              <input className="field" id="phone" aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "phone-err" : undefined} onBlur={(e) => checkField(e.currentTarget.form!, "phone")} name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+91 ..." />
              <FieldError id="phone" msg={errors.phone} />
            </div>
            <div>
              <label className="label" htmlFor="service">I&apos;m interested in</label>
              <select className="field appearance-none" id="service" name="service" defaultValue="">
                <option value="" disabled className="bg-ink">Choose a service</option>
                {services.map((s) => <option key={s.id} className="bg-ink">{s.title}</option>)}
                <option className="bg-ink">Something else</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="budget">Budget</label>
              <select className="field appearance-none" id="budget" name="budget" defaultValue="">
                <option value="" disabled className="bg-ink">Select a range</option>
                {budgets.map((b) => <option key={b} className="bg-ink">{b}</option>)}
              </select>
            </div>
            </>)}
            {mode === "demo" && (
              <>
                <div>
                  <label className="label" htmlFor="date">Preferred date *</label>
                  <input className="field" id="date" aria-invalid={errors.date ? true : undefined} aria-describedby={errors.date ? "date-err" : undefined} onBlur={(e) => checkField(e.currentTarget.form!, "date")} name="date" type="date" min={today} required />
                  <FieldError id="date" msg={errors.date} />
                </div>
                <div>
                  <label className="label" htmlFor="slot">Preferred time *</label>
                  <select className="field appearance-none" id="slot" aria-invalid={errors.slot ? true : undefined} aria-describedby={errors.slot ? "slot-err" : undefined} onBlur={(e) => checkField(e.currentTarget.form!, "slot")} name="slot" required defaultValue="">
                    <option value="" disabled className="bg-ink">Pick a slot</option>
                    {SLOT_DEFS.map((s) => { const l = slotLabel(s, tz); return <option key={s.name} value={l} className="bg-ink">{l}</option>; })}
                  </select>
                  <FieldError id="slot" msg={errors.slot} />
                </div>
              </>
            )}
            <div className="sm:col-span-2">
              <label className="label" htmlFor="message">{mode === "demo" ? "What would you like to see?" : "Tell us about your project *"}</label>
              <textarea
                className="field min-h-[130px] resize-y"
                id="message" aria-invalid={errors.message ? true : undefined} aria-describedby={errors.message ? "message-err" : undefined} onBlur={(e) => checkField(e.currentTarget.form!, "message")}
                name="message"
                minLength={mode === "demo" ? undefined : 10}
                maxLength={3000}
                required={mode !== "demo"}
                placeholder="Goals, timeline, links to your current site..."
              />
              <FieldError id="message" msg={errors.message} />
            </div>

            {/* Anti-spam human verification */}
            <div className="sm:col-span-2">
              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet/20 text-violet">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <label htmlFor="captchaAnswer" className="block text-xs font-semibold uppercase tracking-[0.14em] text-fog">
                      Anti-spam check *
                    </label>
                    <p className="text-sm font-medium text-white">
                      {captchaState === "ready" && captcha ? captcha.question : captchaState === "loading" ? "Loading verification..." : "Verification unavailable"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="captchaAnswer"
                    name="captchaAnswer"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    required
                    maxLength={3}
                    disabled={captchaState !== "ready"}
                    value={captchaAnswer}
                    onChange={(e) => setCaptchaAnswer(e.target.value)}
                    placeholder="Answer"
                    className="field !w-28 !py-2.5 text-center"
                  />
                  <button
                    type="button"
                    onClick={loadCaptcha}
                    disabled={captchaState === "loading"}
                    aria-label={captchaState === "error" ? "Retry loading the verification question" : "Refresh verification question"}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 text-fog transition hover:border-white/25 hover:text-white disabled:opacity-50"
                  >
                    <RotateCw className={`h-4 w-4 ${captchaState === "loading" ? "animate-spin" : ""}`} />
                  </button>
                </div>
              </div>
              <div role="status" aria-live="polite" className="mt-2 min-h-[1.25rem] text-sm">
                {captchaState === "error" && (
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-red-400">
                    {captchaError}
                    <button type="button" onClick={loadCaptcha} className="font-semibold text-white underline underline-offset-4 hover:text-cyan">
                      Retry verification
                    </button>
                  </span>
                )}
                {captchaState === "loading" && <span className="text-fog">Loading verification…</span>}
              </div>
            </div>

            {/* honeypot */}
            <input type="hidden" name="timezone" value={tz} />
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-fog">We reply within one business day. Protected against automated spam.</p>
              <button type="submit" disabled={status === "sending" || captchaState !== "ready"} className="btn-primary w-full shrink-0 whitespace-nowrap disabled:opacity-60 sm:w-auto">
                {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {status === "sending" ? "Sending…" : mode === "demo" ? "Request my demo" : "Send message"}
                {status !== "sending" && <ArrowUpRight className="h-4 w-4" />}
              </button>
            </div>
            {status === "error" && <p role="alert" className="text-sm text-red-400 sm:col-span-2">{error}</p>}
            {status === "draft" && (
              <div role="alert" className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-4 text-sm sm:col-span-2">
                <p className="font-semibold text-white">Your message has not been sent yet.</p>
                <p className="mt-1 text-fog">
                  {error} Your details are still in the form. An email draft only reaches us after you press Send in your email app.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={draftHref} className="btn-primary !px-4 !py-2 !text-xs">
                    <Mail className="h-3.5 w-3.5" /> Open email draft
                  </a>
                  <a href={site.gmailHref} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2 !text-xs">
                    Open Gmail <ExternalLink className="h-3 w-3" />
                  </a>
                  <span className="self-center text-xs text-fog">Or fix your connection and press the send button again.</span>
                </div>
              </div>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
