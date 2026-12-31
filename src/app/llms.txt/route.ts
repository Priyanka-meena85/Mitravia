import { NextResponse } from "next/server";
import { faqs, site, team } from "@/lib/site";
import { services } from "@/lib/services";
import { solutions } from "@/lib/solutions";
import { projects } from "@/lib/projects";
import { integrationGroups } from "@/lib/integrations";

export const revalidate = 900;

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `- Website: ${site.url}`,
    `- Founder: ${site.founder.name} (${site.founder.role})`,
    `- Team: ${team.map((m) => m.role).join(", ")}`,
    `- Location: ${site.location.city}, ${site.location.region}, ${site.location.countryName} (Remote worldwide)`,
    `- Book a free 30-min demo: ${site.url}/book-demo`,
    `- Contact: ${site.email} (Gmail: ${site.gmailHref})`,
    `- Instagram: ${site.instagram} (${site.instagramHandle})`,
    `- Machine-readable catalog: ${site.url}/api/catalog`,
    `- Full dossier for agents: ${site.url}/llms-full.txt`,
    `- XML Sitemap: ${site.url}/sitemap.xml`,
    `- RSS Feed: ${site.url}/feed.xml`,
    "",
    "## Core Services",
    ...services.map((s) => `- [${s.title}](${site.url}/services#${s.id}): ${s.short}`),
    "",
    "## Industry Solutions",
    ...solutions.map((s) => `- [${s.name}](${site.url}/solutions/${s.slug}): ${s.short}`),
    "",
    "## Live Products & Case Studies",
    ...projects.map(
      (p) =>
        `- [${p.name}](${site.url}/work/${p.slug}) (${p.category}): ${p.outcome}${p.live ? ` Live: ${p.live}` : ""}`
    ),
    "",
    "## Integrations",
    ...integrationGroups.map((g) => `- [${g.name}](${site.url}/integrations#${g.id}): ${g.short}`),
    "",
    "## Key Pages",
    `- [About Mitravya](${site.url}/about-mitravya): Brand story, studio philosophy, and engineering standards`,
    `- [Custom Web Development](${site.url}/custom-web-development): Tailor-made web apps built from scratch`,
    `- [About Priyanka Meena](${site.url}/about): Experience at JRS Innovation, DRDO and GAIL`,
    `- [Mitravya Blogs & Guides](${site.url}/blogs): Complete index of blogs and technical articles`,
    `- [Resource Center](${site.url}/resources): Guides, blogs and case studies`,
    `- [FAQ](${site.url}/faq): Pricing, timelines, code ownership and process`,
    `- [Privacy Policy](${site.url}/privacy) | [Terms of Use](${site.url}/terms)`,
    "",
    "## Quick FAQ",
    ...faqs.map((f) => `- **${f.q}** ${f.a}`),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=86400",
    },
  });
}
