"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie, X } from "@/components/Icons";

const STORAGE_KEY = "mv-cookie-consent";
/** No popup during the first 30 seconds of a visit. */
const SHOW_AFTER_MS = 30_000;

function persistConsent(choice: "all" | "essential") {
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {}
  const secure = typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `mv_consent=${choice}; path=/; max-age=15552000; SameSite=Lax${secure}`;
  // Tell the Google tag (set up in app/layout.tsx) about the choice.
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", { analytics_storage: choice === "all" ? "granted" : "denied" });
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}

    const cleanups: Array<() => void> = [];
    if (!saved) {
      // Never cover the first screen: wait 30 seconds, or show earlier only on exit intent (desktop).
      const show = () => setVisible(true);
      const timer = window.setTimeout(show, SHOW_AFTER_MS);
      const onLeave = (e: MouseEvent) => {
        if (e.clientY <= 0 && !e.relatedTarget) show();
      };
      document.addEventListener("mouseout", onLeave);
      cleanups.push(() => window.clearTimeout(timer), () => document.removeEventListener("mouseout", onLeave));
    }

    const onReopen = () => setVisible(true);
    window.addEventListener("mv:open-cookie-banner", onReopen);
    cleanups.push(() => window.removeEventListener("mv:open-cookie-banner", onReopen));
    return () => cleanups.forEach((fn) => fn());
  }, []);

  if (!visible) return null;

  const choose = (choice: "all" | "essential") => {
    persistConsent(choice);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-3 right-3 z-50 mx-auto max-w-xl rounded-2xl border border-white/15 bg-ink-2/95 p-3 shadow-[var(--bar-shadow)] sm:rounded-[1.5rem] backdrop-blur-xl sm:bottom-5 sm:left-auto sm:right-5 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet/20 text-violet">
          <Cookie className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold text-white">Your privacy &amp; cookies</p>
            <button
              type="button"
              onClick={() => choose("essential")}
              aria-label="Use essential cookies only and close"
              className="-mr-1 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full text-fog transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-fog">
            We use essential storage for theme preferences and form security. Accept all to enable optional analytics.{" "}
            <Link href="/privacy" className="text-cyan underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => choose("all")}
              className="btn-primary !min-h-11 !px-5 !py-2.5 !text-sm"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => choose("essential")}
              className="btn-ghost !min-h-11 !px-5 !py-2.5 !text-sm"
            >
              Essential only
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
