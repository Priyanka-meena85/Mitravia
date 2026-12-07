import { createHash, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "mv_admin";
export const SESSION_TTL = 60 * 60 * 24 * 7; // 7 days

const ISSUER = "mitravya";
const AUDIENCE = "admin";

const secretKey = () => {
  const s = process.env.ADMIN_SECRET;
  return s && s.length >= 32 ? new TextEncoder().encode(s) : null;
};

const passwordFingerprint = () =>
  createHash("sha256").update(process.env.ADMIN_PASSWORD || "").digest("hex").slice(0, 16);

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export const adminConfigured = () => Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && secretKey());

export async function createSession(username: string) {
  const key = secretKey();
  if (!key) throw new Error("ADMIN_SECRET missing");
  return new SignJWT({ role: "admin", fp: passwordFingerprint() })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setSubject(username)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL}s`)
    .sign(key);
}

export async function verifySession(token?: string) {
  const key = secretKey();
  if (!token || !key || !adminConfigured()) return null;
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      issuer: ISSUER,
      audience: AUDIENCE,
    });
    const fp = typeof payload.fp === "string" ? payload.fp : "";
    if (payload.role !== "admin" || !payload.sub) return null;
    if (!safeEqual(payload.sub, process.env.ADMIN_USERNAME!)) return null;
    if (!safeEqual(fp, passwordFingerprint())) return null;
    return payload;
  } catch {
    return null;
  }
}
