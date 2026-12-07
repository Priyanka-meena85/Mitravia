"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Loader2, Mail, RotateCw, ShieldCheck } from "@/components/Icons";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type Mode = "demo" | "contact";
type Status = "idle" | "sending" | "sent" | "error";

const budgets = ["Under ₹50k", "₹50k – ₹1.5L", "₹1.5L – ₹5L", "₹5L+", "Not sure yet"];
const slots = ["Morning (10am – 1pm IST)", "Afternoon (1pm – 5pm IST)", "Evening (5pm – 8pm IST)"];

export default function ContactForm({ mode = "contact" }: { mode?: Mode }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [captcha, setCaptcha] = useState<{ question: string; token: string } | null>(null);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [loadingCaptcha, setLoadingCaptcha] = useState(false);
  const today = new Date().toISOString().slice(0, 10);

  const loadCaptcha = useCallback(async () => {
    setLoadingCaptcha(true);
    try {
      const res = await fetch("/api/captcha", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setCaptcha(json);
        setCaptchaAnswer("");
      }
    } finally {
      setLoadingCaptcha(false);
    }
  }, []);

  useEffect(() => {
    loadCaptcha();
  }, [loadCaptcha]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!captcha?.token) {
      setStatus("error");
      setError("Human verification is still loading. Please try again.");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          type: mode,
          captchaToken: captcha.token,
          captchaAnswer: captchaAnswer.trim(),
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus("sent");
        form.reset();
        loadCaptcha();
        return;
      }
      if (json.fallback) {
        // Email delivery isn't configured on the server: redirect to Gmail / default mail app with prefilled message.
        const subject = mode === "demo" ? `Demo request from ${data.name}` : `Enquiry from ${data.name}`;
        const body = Object.entries(data)
          .filter(([k, v]) => v && k !== "website" && k !== "captchaAnswer")
          .map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`)
          .join("\n");
        const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        setStatus("sent");
        loadCaptcha();
        return;
      }
      loadCaptcha();
      throw new Error(json.error || "Something went wrong.");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="ring-gradient relative overflow-hidden rounded-[2rem] bg-ink-2 p-6 sm:p-10">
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
              {mode === "demo" ? "Your demo is requested" : "Message received"}
            </h3>
            <p className="mt-3 max-w-sm text-fog">
              Thank you! We reply within one business day. For anything urgent, email us directly via Gmail or your mail app.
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
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="name">Full name *</label>
              <input className="field" id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Your name" />
            </div>
            <div>
              <label className="label" htmlFor="email">Work email *</label>
              <input className="field" id="email" name="email" type="email" required maxLength={150} autoComplete="email" placeholder="you@company.com" />
            </div>
            <div>
              <label className="label" htmlFor="company">Company</label>
              <input className="field" id="company" name="company" maxLength={120} autoComplete="organization" placeholder="Company or project" />
            </div>
            <div>
              <label className="label" htmlFor="phone">Phone (optional)</label>
              <input className="field" id="phone" name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+91 ..." />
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
            {mode === "demo" && (
              <>
                <div>
                  <label className="label" htmlFor="date">Preferred date *</label>
                  <input className="field" id="date" name="date" type="date" min={today} required />
                </div>
                <div>
                  <label className="label" htmlFor="slot">Preferred time *</label>
                  <select className="field appearance-none" id="slot" name="slot" required defaultValue="">
                    <option value="" disabled className="bg-ink">Pick a slot</option>
                    {slots.map((s) => <option key={s} className="bg-ink">{s}</option>)}
                  </select>
                </div>
              </>
            )}
            <div className="sm:col-span-2">
              <label className="label" htmlFor="message">{mode === "demo" ? "What would you like to see?" : "Tell us about your project *"}</label>
              <textarea
                className="field min-h-[130px] resize-y"
                id="message"
                name="message"
                minLength={mode === "contact" ? 10 : undefined}
                maxLength={3000}
                required={mode === "contact"}
                placeholder="Goals, timeline, links to your current site..."
              />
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
                      {captcha ? captcha.question : "Loading verification..."}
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
                    value={captchaAnswer}
                    onChange={(e) => setCaptchaAnswer(e.target.value)}
                    placeholder="Answer"
                    className="field !w-28 !py-2.5 text-center"
                  />
                  <button
                    type="button"
                    onClick={loadCaptcha}
                    disabled={loadingCaptcha}
                    aria-label="Refresh verification question"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 text-fog transition hover:border-white/25 hover:text-white disabled:opacity-50"
                  >
                    <RotateCw className={`h-4 w-4 ${loadingCaptcha ? "animate-spin" : ""}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* honeypot */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-fog">We reply within one business day. Protected against automated spam.</p>
              <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
                {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {mode === "demo" ? "Request my demo" : "Send message"}
                {status !== "sending" && <ArrowUpRight className="h-4 w-4" />}
              </button>
            </div>
            {status === "error" && <p role="alert" className="text-sm text-red-400 sm:col-span-2">{error}</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
