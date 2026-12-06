"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type Mode = "demo" | "contact";
type Status = "idle" | "sending" | "sent" | "error";

const budgets = ["Under ₹50k", "₹50k – ₹1.5L", "₹1.5L – ₹5L", "₹5L+", "Not sure yet"];
const slots = ["Morning (10am – 1pm IST)", "Afternoon (1pm – 5pm IST)", "Evening (5pm – 8pm IST)"];

export default function ContactForm({ mode = "contact" }: { mode?: Mode }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: mode }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (json.fallback) {
        // Email delivery isn't configured on the server: open the visitor's mail app with a prefilled message.
        const subject = mode === "demo" ? `Demo request from ${data.name}` : `Enquiry from ${data.name}`;
        const body = Object.entries(data)
          .filter(([k, v]) => v && k !== "website")
          .map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`)
          .join("\n");
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus("sent");
        return;
      }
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
              Thank you! We reply within one business day. For anything urgent, message us on WhatsApp.
            </p>
            <div className="mt-8 flex gap-3">
              <a href={site.whatsapp} target="_blank" rel="noopener" className="btn-primary">WhatsApp us</a>
              <button onClick={() => setStatus("idle")} className="btn-ghost">Send another</button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="name">Full name *</label>
              <input className="field" id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Your name" />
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
              <label className="label" htmlFor="phone">Phone / WhatsApp</label>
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
                  <input className="field [color-scheme:dark]" id="date" name="date" type="date" min={today} required />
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
              <textarea className="field min-h-[130px] resize-y" id="message" name="message" maxLength={3000} required={mode === "contact"} placeholder="Goals, timeline, links to your current site..." />
            </div>
            {/* honeypot */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-fog">We reply within one business day. No spam, ever.</p>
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
