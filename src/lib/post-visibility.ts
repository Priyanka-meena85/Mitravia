/**
 * The single rule for what the public site may show.
 * A post is public only when it is published AND its publish timestamp is at or before "now".
 * Timestamps are compared as absolute instants (Date.parse), never as local calendar days, so the
 * server time zone cannot shift the boundary. A date-only value such as "2026-12-25" is read as
 * 00:00 UTC (05:30 IST). An unparseable date is treated as not public.
 *
 * Deliberately free of server-only imports so it can be unit-tested with `node --test`.
 */
export type Publishable = { status: string; date: string };

export function isPublicPost(post: Publishable, now: number = Date.now()): boolean {
  if (post.status !== "published") return false;
  const at = Date.parse(post.date);
  return Number.isFinite(at) && at <= now;
}

/**
 * "Now" for public visibility. STAGING_TEST_NOW (an ISO timestamp) is honoured only when
 * ALLOW_TEST_CLOCK=1 so staging can step across a scheduled boundary. It is ignored otherwise.
 */
export function publicNow(): number {
  if (process.env.ALLOW_TEST_CLOCK === "1" && process.env.STAGING_TEST_NOW) {
    const t = Date.parse(process.env.STAGING_TEST_NOW);
    if (Number.isFinite(t)) return t;
  }
  return Date.now();
}
