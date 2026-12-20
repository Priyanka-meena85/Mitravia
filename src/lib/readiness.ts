import "server-only";
import { adminConfigured } from "./auth";
import { captchaSecretConfigured } from "./captcha";
import { clientIpSource } from "./rate-limit";
import { securityBackend } from "./security-state";

const PING_TIMEOUT_MS = 3000;

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  let t: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    t = setTimeout(() => reject(new Error("timeout")), ms);
  });
  return Promise.race([p, timeout]).finally(() => clearTimeout(t));
}

export type Readiness = {
  ready: boolean;
  checks: {
    storage: { backend: "mongodb" | "local"; ok: boolean; latencyMs?: number; note?: string };
    security: { ok: boolean; captchaSecret: boolean; sharedState: "mongodb" | "memory" | "unavailable" };
  };
  config: { adminConfigured: boolean; emailConfigured: boolean; clientIpSource: string; testClock: boolean };
};

/**
 * Readiness reflects the backend that handles durable writes, not just whether the site can render.
 * With MongoDB configured, the public pages may keep serving bundled fallback content during an outage,
 * but the CMS cannot save, so this reports not-ready. Raw driver errors are never returned.
 */
export async function getReadiness(): Promise<Readiness> {
  let storage: Readiness["checks"]["storage"];
  if (process.env.MONGODB_URI) {
    const started = Date.now();
    try {
      const { getMongoDb } = await import("./db/mongo-store");
      await withTimeout((async () => (await getMongoDb()).command({ ping: 1 }))(), PING_TIMEOUT_MS);
      storage = { backend: "mongodb", ok: true, latencyMs: Date.now() - started };
    } catch {
      storage = { backend: "mongodb", ok: false, note: "Database unreachable. Public pages may be serving bundled fallback content and saving is unavailable." };
    }
  } else if (process.env.VERCEL) {
    // The local file store is read-only on Vercel, so writes can never succeed there.
    storage = { backend: "local", ok: false, note: "MONGODB_URI is not set; the file store is read-only on Vercel." };
  } else {
    storage = { backend: "local", ok: true, note: "File store in ./data (local development or a single server)." };
  }

  const sharedState = securityBackend();
  const captchaSecret = captchaSecretConfigured() || process.env.NODE_ENV !== "production";
  const security = { ok: captchaSecret && sharedState !== "unavailable", captchaSecret, sharedState };

  return {
    ready: storage.ok && security.ok,
    checks: { storage, security },
    config: {
      adminConfigured: adminConfigured(),
      // Configuration only: true means keys are present, NOT that mail is delivering. Use the form smoke test for delivery.
      emailConfigured: Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL),
      clientIpSource: clientIpSource(),
      testClock: process.env.ALLOW_TEST_CLOCK === "1" && Boolean(process.env.STAGING_TEST_NOW),
    },
  };
}
