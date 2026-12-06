import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "mv_admin";
export const SESSION_TTL = 60 * 60 * 24 * 7; // 7 days

const secretKey = () => {
  const s = process.env.ADMIN_SECRET;
  return s && s.length >= 32 ? new TextEncoder().encode(s) : null;
};

export const adminConfigured = () => Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD && secretKey());

export async function createSession(username: string) {
  const key = secretKey();
  if (!key) throw new Error("ADMIN_SECRET missing");
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(username)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL}s`)
    .sign(key);
}

export async function verifySession(token?: string) {
  const key = secretKey();
  if (!token || !key) return null;
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    return payload.role === "admin" && payload.sub === process.env.ADMIN_USERNAME ? payload : null;
  } catch {
    return null;
  }
}
