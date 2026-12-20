import { NextResponse } from "next/server";
import { getReadiness } from "@/lib/readiness";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

/**
 * READINESS. Use this for deployment gates and uptime monitors that should fail when the site
 * cannot do its job.
 *   200  ready: true   the configured database answered and the request controls are configured
 *   503  ready: false  database unreachable (within ~3s), or controls/secrets missing
 * For plain "is the process up" use GET /api/health/live, which never touches dependencies.
 * `ok` mirrors `ready` and `storage` keeps its previous string meaning for existing consumers.
 */
export async function GET() {
  const r = await getReadiness();
  return NextResponse.json(
    {
      ok: r.ready,
      ready: r.ready,
      live: true,
      siteUrl: site.url,
      storage: r.checks.storage.backend,
      adminReady: r.config.adminConfigured,
      emailReady: r.config.emailConfigured,
      checks: r.checks,
      config: r.config,
      timestamp: new Date().toISOString(),
    },
    { status: r.ready ? 200 : 503, headers: { "Cache-Control": "no-store" } }
  );
}
