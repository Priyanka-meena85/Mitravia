import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const disallowed = ["/api/admin/", "/admin/", "/api/contact", "/api/captcha"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/", "/api/admin/"] },
      { userAgent: "Googlebot", allow: "/", disallow: disallowed },
      { userAgent: "Bingbot", allow: "/", disallow: disallowed },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: disallowed },
      { userAgent: "ChatGPT-User", allow: "/", disallow: disallowed },
      { userAgent: "GPTBot", allow: "/", disallow: disallowed },
      { userAgent: "ClaudeBot", allow: "/", disallow: disallowed },
      { userAgent: "Claude-Web", allow: "/", disallow: disallowed },
      { userAgent: "PerplexityBot", allow: "/", disallow: disallowed },
      { userAgent: "Google-Extended", allow: "/", disallow: disallowed },
      { userAgent: "Applebot-Extended", allow: "/", disallow: disallowed },
      { userAgent: "DuckAssistBot", allow: "/", disallow: disallowed },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
