import "server-only";
import { consumeRateLimit, resetRateLimit } from "./security-state";

/**
 * Which request header carries the real client address depends on the hosting proxy, so it is
 * configured rather than guessed:
 *
 *   TRUSTED_IP_HEADER   header the proxy sets/overwrites (e.g. x-real-ip, cf-connecting-ip,
 *                       x-vercel-forwarded-for, x-forwarded-for)
 *   TRUSTED_PROXY_HOPS  for x-forwarded-for only: how many trusted proxies append to it (default 1)
 *
 * On Vercel the platform overwrites these headers, so no configuration is needed there. Anywhere
 * else without TRUSTED_IP_HEADER we use the right-most x-forwarded-for entry (the one appended by
 * the nearest proxy) and never the left-most one, which a visitor can set to anything.
 */
const first = (v: string | null) => v?.split(",")[0]?.trim() || "";

function forwardedFor(v: string | null, hops: number): string {
  const parts = (v ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return parts[Math.max(0, parts.length - hops)] ?? "";
}

export function clientIpSource(): string {
  if (process.env.TRUSTED_IP_HEADER) return process.env.TRUSTED_IP_HEADER.toLowerCase();
  if (process.env.VERCEL) return "vercel";
  return "default";
}

export function clientIp(req: Request): string {
  const h = req.headers;
  const configured = process.env.TRUSTED_IP_HEADER?.trim().toLowerCase();
  let ip = "";
  if (configured) {
    const hops = Math.max(1, Number(process.env.TRUSTED_PROXY_HOPS) || 1);
    ip = configured === "x-forwarded-for" ? forwardedFor(h.get(configured), hops) : first(h.get(configured));
  } else if (process.env.VERCEL) {
    ip = first(h.get("x-vercel-forwarded-for")) || first(h.get("x-real-ip")) || first(h.get("x-forwarded-for"));
  } else {
    ip = forwardedFor(h.get("x-forwarded-for"), 1) || first(h.get("x-real-ip"));
  }
  // Keys are stored in the database; keep them short and free of odd characters.
  return ip.replace(/[^0-9a-fA-F:.]/g, "").slice(0, 45) || "local";
}

export function checkRateLimit(opts: { key: string; max: number; windowMs: number }) {
  return consumeRateLimit(opts);
}

export function clearRateLimit(key: string) {
  return resetRateLimit(key);
}
