/**
 * One JSON line per security event on stdout. Vercel keeps these in Runtime Logs and a Log Drain can forward
 * them to a SIEM (Datadog, Axiom, Better Stack...). Never log passwords, codes, tokens or full request bodies.
 */
export type SecurityEvent =
  | "admin_login_ok"
  | "admin_login_fail"
  | "admin_login_mfa_fail"
  | "admin_login_rate_limited"
  | "csrf_blocked"
  | "probe_blocked"
  | "admin_unauthenticated"
  | "admin_action";

export function securityLog(event: SecurityEvent, fields: Record<string, string | number | boolean | undefined> = {}) {
  console.warn(JSON.stringify({ type: "security", event, ts: new Date().toISOString(), ...fields }));
}
