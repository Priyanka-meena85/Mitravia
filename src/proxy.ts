import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { securityLog } from "@/lib/security-log";

// Paths only scanners and bots request. None exist on this site, so answer 404 and log it.
const PROBE = /^\/(wp-admin|wp-login\.php|wp-content|wp-includes|xmlrpc\.php|phpmyadmin|pma|cgi-bin|\.env|\.git|\.svn|\.aws|\.ssh|\.DS_Store|vendor\/phpunit|actuator|server-status|boaform|HNAP1)(\/|$|\.)/i;

const PUBLIC = new Set(["/admin/login", "/api/admin/login"]);

function isSameOrigin(origin: string | null, host: string) {
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "";
  const proto = req.headers.get("x-forwarded-proto");
  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");

  // Force HTTPS in production behind TLS-terminating proxies when accessed over plain HTTP.
  if (process.env.NODE_ENV === "production" && !isLocal && proto === "http") {
    const httpsUrl = req.nextUrl.clone();
    httpsUrl.protocol = "https:";
    return NextResponse.redirect(httpsUrl, 301);
  }

  // One public address: once the real domain is live, send the old *.vercel.app address to it (308 keeps the
  // method and path). Off by default so nothing breaks while DNS is still being connected; enable with
  // REDIRECT_TO_SITE_URL=1 after the domain shows as valid in Vercel.
  if (process.env.REDIRECT_TO_SITE_URL === "1") {
    try {
      const configured = process.env.NEXT_PUBLIC_SITE_URL || "";
      const canonical = new URL(!configured || /vercel\.app/.test(configured) ? "https://www.mitravya.com" : configured);
      const bareHost = host.split(":")[0];
      if (bareHost === "mitravia-mu.vercel.app" && canonical.host !== bareHost) {
        return NextResponse.redirect(new URL(`${pathname}${req.nextUrl.search}`, canonical.origin), 308);
      }
    } catch {
      /* invalid NEXT_PUBLIC_SITE_URL: skip the redirect */
    }
  }

  if (PROBE.test(pathname)) {
    securityLog("probe_blocked", { path: pathname.slice(0, 80) });
    return new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  if (!pathname.startsWith("/admin") && !pathname.startsWith("/api/admin")) {
    return NextResponse.next();
  }

  const isApi = pathname.startsWith("/api/");

  // CSRF: state-changing admin requests must come from this site.
  if (isApi && !["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    const fetchSite = req.headers.get("sec-fetch-site");
    if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
      securityLog("csrf_blocked", { path: pathname });
      return NextResponse.json({ error: "Cross-site request blocked." }, { status: 403 });
    }
    if (!isSameOrigin(req.headers.get("origin"), host)) {
      return NextResponse.json({ error: "Cross-site request blocked." }, { status: 403 });
    }
  }

  if (PUBLIC.has(pathname)) return NextResponse.next();

  const ok = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
  if (ok) {
    // Audit trail: who changed what. Only method, path and user: never request bodies.
    if (isApi && !["GET", "HEAD", "OPTIONS"].includes(req.method)) {
      securityLog("admin_action", { method: req.method, path: pathname, user: String(ok.sub ?? "") });
    }
    return NextResponse.next();
  }

  securityLog("admin_unauthenticated", { path: pathname });
  if (isApi) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  const url = new URL("/admin/login", req.url);
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|icon.svg|apple-icon|sw.js|offline.html|icons/).*)"],
};
