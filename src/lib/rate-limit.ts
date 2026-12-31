import "server-only";
import { consumeRateLimit, resetRateLimit } from "./security-state";

export { clientIp, clientIpSource } from "./client-ip";

export function checkRateLimit(opts: { key: string; max: number; windowMs: number }) {
  return consumeRateLimit(opts);
}

export function clearRateLimit(key: string) {
  return resetRateLimit(key);
}
