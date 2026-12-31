"use client";

import { useState } from "react";
import { m as motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Loader2, Lock } from "@/components/Icons";
import Logo from "@/components/Logo";

export default function LoginForm({ configured }: { configured: boolean }) {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [needsCode, setNeedsCode] = useState(false);
  const [error, setError] = useState(configured ? "" : "Admin isn't configured yet. Add ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SECRET to your .env.local file.");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    let res: Response;
    try {
      res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
      setBusy(false);
      return;
    }
    if (res.ok) {
      const next = new URLSearchParams(window.location.search).get("next");
      window.location.href = next && next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin";
      return;
    }
    const j = await res.json().catch(() => ({}));
    if (j.needsCode) setNeedsCode(true);
    setError(j.error || "Sign-in failed.");
    setBusy(false);
  }

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      <div aria-hidden className="absolute inset-0 grid-bg" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-[140px]" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] animate-spin-slow">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-gold shadow-[0_0_20px_#e9c46a]" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: 10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1000 }}
        className="ring-gradient relative w-full max-w-md rounded-[2rem] bg-ink-2/90 p-8 backdrop-blur-xl sm:p-10"
      >
        <Logo />
        <h1 className="mt-8 text-3xl font-semibold text-white">Welcome back</h1>
        <p className="mt-2 text-sm text-fog">Sign in to manage posts, categories and media.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label className="label" htmlFor="username">Username</label>
            <input id="username" name="username" className="field" autoComplete="username" required autoFocus disabled={!configured} />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <div className="relative">
              <input id="password" name="password" type={show ? "text" : "password"} className="field pr-11" autoComplete="current-password" required disabled={!configured} />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-fog hover:text-white" aria-label={show ? "Hide password" : "Show password"}>
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          {needsCode && (
            <div>
              <label className="label" htmlFor="code">Authenticator code</label>
              <input id="code" name="code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} className="field" autoComplete="one-time-code" required autoFocus />
            </div>
          )}
          {error && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}
          <button type="submit" disabled={busy || !configured} className="btn-primary w-full !py-3.5 disabled:opacity-60">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} Sign in <ArrowRight className="h-4 w-4" />
          </button>
        </form>
        <p className="mt-8 text-center text-xs text-fog">Protected area · Sessions expire after 12 hours</p>
      </motion.div>
    </div>
  );
}
