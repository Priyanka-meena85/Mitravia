import type { NextConfig } from "next";

const siteOrigin = (() => {
  try {
    return process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin : "";
  } catch {
    return "";
  }
})();

const extraEmbedOrigins = (process.env.EMBED_ALLOWED_ORIGINS || "")
  .split(/[,\s]+/)
  .map((s) => s.trim())
  .filter(Boolean);

const frameAncestors = Array.from(
  new Set([
    "'self'",
    "https://mitravia-mu.vercel.app",
    "https://mitravya.com",
    "https://www.mitravya.com",
    "https://*.vercel.app",
    ...(siteOrigin ? [siteOrigin] : []),
    ...extraEmbedOrigins,
  ])
).join(" ");

const isProd = process.env.NODE_ENV === "production";

/**
 * Content-Security-Policy. Only this site and Google Tag Manager/Analytics may run scripts, so an
 * injected <script src="https://evil.example/ads.js"> is blocked. Inline scripts stay allowed because
 * Next.js, JSON-LD and the theme/consent bootstrap are inline (a nonce would make every page dynamic).
 * Project previews embed our own live demos in iframes, hence frame-src https:.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"} https://www.googletagmanager.com https://www.google-analytics.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net",
  "frame-src https:",
  "media-src 'self' blob: https:",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${frameAncestors}`,
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

// Static files keep their names between deploys, so cache them for a week and refresh in the background.
const assetCache = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Merged pages keep their old links and search ranking.
      { source: "/about-mitravya", destination: "/about", permanent: true },
      { source: "/blogs", destination: "/blog", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: csp },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      ...["/images/:path*", "/projects/:path*", "/brand/:path*", "/icons/:path*", "/noise.png"].map((source) => ({ source, headers: assetCache })),
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        ],
      },
      {
        source: "/api/admin/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        ],
      },
    ];
  },
};

export default nextConfig;
