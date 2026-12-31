"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { AlertCircle, CheckCircle2, X } from "@/components/Icons";

/** fetch wrapper: JSON in/out, throws the server's error message. */
export async function api<T = unknown>(url: string, init: RequestInit & { json?: unknown } = {}): Promise<T> {
  const { json, ...rest } = init;
  const res = await fetch(url, {
    ...rest,
    headers: json !== undefined ? { "Content-Type": "application/json", ...rest.headers } : rest.headers,
    body: json !== undefined ? JSON.stringify(json) : rest.body,
  });
  if (res.status === 401) {
    window.location.href = `/admin/login?next=${encodeURIComponent(window.location.pathname)}`;
    throw new Error("Session expired — please sign in again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  return data as T;
}

type ToastAction = { label: string; onClick: () => void };
type Toast = { id: number; msg: string; kind: "ok" | "error"; action?: ToastAction; ms: number };

export function toast(msg: string, kind: Toast["kind"] = "ok", action?: ToastAction, ms?: number) {
  window.dispatchEvent(new CustomEvent("mv-toast", { detail: { msg, kind, action, ms } }));
}

/**
 * Delayed delete with undo. `hide` removes the item from the screen at once; the real delete (`commit`) only runs
 * after `delayMs` unless Undo is pressed, in which case `restore` puts it back and nothing is deleted.
 * If the tab is closed inside the window the item is simply not deleted (safe failure).
 */
export function deleteWithUndo(o: { message: string; hide: () => void; restore: () => void; commit: () => Promise<void>; delayMs?: number }) {
  const delay = o.delayMs ?? 8000;
  let undone = false;
  o.hide();
  const timer = setTimeout(async () => {
    if (undone) return;
    try {
      await o.commit();
    } catch (e) {
      o.restore();
      toast(`Couldn't delete: ${(e as Error).message}`, "error");
    }
  }, delay);
  toast(o.message, "ok", { label: "Undo", onClick: () => { undone = true; clearTimeout(timer); o.restore(); toast("Restored."); } }, delay);
}

export function Toaster() {
  const [items, setItems] = useState<Toast[]>([]);
  useEffect(() => {
    const on = (e: Event) => {
      const { msg, kind, action, ms } = (e as CustomEvent).detail;
      const id = Date.now() + Math.random();
      setItems((t) => [...t, { id, msg, kind, action, ms }]);
      setTimeout(() => setItems((t) => t.filter((x) => x.id !== id)), ms ?? (kind === "error" ? 6000 : 3500));
    };
    window.addEventListener("mv-toast", on);
    return () => window.removeEventListener("mv-toast", on);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-[200] flex w-[min(380px,calc(100vw-2.5rem))] flex-col gap-2" role="status" aria-live="polite">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40 }}
            className={`flex items-start gap-3 rounded-2xl border p-4 text-sm shadow-2xl backdrop-blur-xl ${
              t.kind === "ok" ? "border-emerald-400/30 bg-emerald-950/80 text-emerald-100" : "border-red-400/30 bg-red-950/85 text-red-100"
            }`}
          >
            {t.kind === "ok" ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <AlertCircle className="h-5 w-5 shrink-0" />}
            <p className="flex-1">{t.msg}</p>
            {t.action && (
              <button
                onClick={() => { t.action!.onClick(); setItems((x) => x.filter((i) => i.id !== t.id)); }}
                className="rounded-lg border border-white/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide hover:bg-white/10"
              >
                {t.action.label}
              </button>
            )}
            <button onClick={() => setItems((x) => x.filter((i) => i.id !== t.id))} aria-label="Dismiss">
              <X className="h-4 w-4 opacity-60" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function Modal({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[150] grid place-items-center bg-black/70 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className={`flex max-h-[90vh] w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-2 shadow-2xl ${wide ? "max-w-4xl" : "max-w-xl"}`}
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
              <h2 className="font-semibold text-white">{title}</h2>
              <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10" aria-label="Close"><X className="h-4 w-4" /></button>
            </div>
            <div className="overflow-y-auto p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const formatBytes = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
export const formatDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const btn = {
  primary: "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet to-iris px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_-10px_rgba(139,92,246,0.8)] transition hover:brightness-110 disabled:opacity-50",
  green: "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_-10px_rgba(16,185,129,0.8)] transition hover:brightness-110 disabled:opacity-50",
  ghost: "inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/[0.07] disabled:opacity-50",
  danger: "inline-flex items-center justify-center gap-2 rounded-xl border border-red-400/25 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/20 disabled:opacity-50",
  icon: "grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-fog transition hover:border-white/25 hover:text-white",
};
