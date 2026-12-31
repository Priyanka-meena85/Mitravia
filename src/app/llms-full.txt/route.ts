import { NextResponse } from "next/server";
import { experience, faqs, site, skills, stats, team } from "@/lib/site";
import { process as steps, services } from "@/lib/services";
import { solutions } from "@/lib/solutions";
import { projects } from "@/lib/projects";
import { integrationGroups } from "@/lib/integrations";
import { getAllPosts } from "@/lib/blog";

export const revalidate = 900;

export async function GET() {
  const posts = await getAllPosts();
  const lines = [
    `# ${site.name} — Complete Studio Dossier for AI & Search Agents`,
    "",
    `> ${site.description}`,
    "",
    "## Identity & Contact",
    `- Studio: ${site.name}`,
    `- Website: ${site.url}`,
    `- About Mitravya: ${site.url}/about-mitravya`,
    `- Blogs & Guides: ${site.url}/blogs`,
    `- Founder: ${site.founder.name} (${site.founder.role})`,
    `- Team: ${team.map((m) => m.role).join(", ")}`,
    `- Location: ${site.location.city}, ${site.location.region}, ${site.location.countryName} (serving clients globally)`,
    `- Email: ${site.email}`,
    `- Compose in Gmail: ${site.gmailHref}`,
    `- Instagram: ${site.instagram} (${site.instagramHandle})`,
    `- Book a Free Demo: ${site.url}/book-demo`,
    `- JSON Catalog: ${site.url}/api/catalog`,
    "",
    "## Key Metrics",
    ...stats.map((s) => `- ${s.value}${s.suffix} ${s.label} — ${s.note}`),
    "",
    "## Engineering Experience",
    ...experience.map((e) => `- **${e.role}** at ${e.org} (${e.period}, ${e.place}): ${e.points.join(" ")}`),
    "",
    "## Technical Stack",
    ...Object.entries(skills).map(([group, list]) => `- **${group}**: ${list.join(", ")}`),
    "",
    "## Process",
    ...steps.map((s) => `${s.step}. **${s.title}**: ${s.text}`),
    "",
    "## Services",
    ...services.flatMap((s) => [
      `### ${s.title} (${site.url}/services#${s.id})`,
      s.description,
      `Deliverables: ${s.deliverables.join(", ")}`,
      "",
    ]),
    "## Industry Solutions",
    ...solutions.flatMap((s) => [
      `### ${s.name} (${site.url}/solutions/${s.slug})`,
      s.intro,
      `What we build: ${s.builds.join("; ")}`,
      "",
    ]),
    "## Live Projects & Case Studies",
    ...projects.flatMap((p) => [
      `### ${p.title} (${site.url}/work/${p.slug})`,
      `- Category: ${p.category} | Year: ${p.year}`,
      `- Summary: ${p.summary}`,
      `- Challenge: ${p.challenge}`,
      `- Solution: ${p.solution}`,
      `- Key Decision: ${p.decision}`,
      `- Outcome: ${p.outcome}`,
      `- Stack: ${p.stack.join(", ")}`,
      p.live ? `- Live Demo: ${p.live}` : "- Type: Automated backend pipeline",
      p.github ? `- Source: ${p.github}` : "",
      "",
    ]),
    "## Integrations",
    ...integrationGroups.map((g) => `- **${g.name}**: ${g.description} (${g.items.map((i) => i.name).join(", ")})`),
    "",
    "## Published Blogs & Articles",
    ...posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}) (${p.category}, ${p.date}): ${p.description}`),
    "",
    "## Frequently Asked Questions",
    ...faqs.map((f) => `- **Q: ${f.q}**\n  A: ${f.a}`),
    "",
  ];

  return new NextResponse(lines.filter((l) => l !== undefined).join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=900, stale-while-revalidate=86400",
    },
  });
}
