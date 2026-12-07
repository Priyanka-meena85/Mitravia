import { NextResponse } from "next/server";
import { faqs, site, skills, stats } from "@/lib/site";
import { process as steps, services } from "@/lib/services";
import { solutions } from "@/lib/solutions";
import { projects } from "@/lib/projects";
import { integrationGroups } from "@/lib/integrations";

export const revalidate = 3600;

export function GET() {
  return NextResponse.json(
    {
      studio: {
        name: site.name,
        url: site.url,
        tagline: site.tagline,
        description: site.description,
        founder: site.founder,
        location: site.location,
        contact: {
          email: site.email,
          emailHref: site.emailHref,
          gmailHref: site.gmailHref,
          instagram: site.instagram,
          bookDemoUrl: `${site.url}/book-demo`,
          contactUrl: `${site.url}/contact`,
        },
        aboutMitravyaUrl: `${site.url}/about-mitravya`,
        blogsUrl: `${site.url}/blogs`,
        llmsTxt: `${site.url}/llms.txt`,
        llmsFullTxt: `${site.url}/llms-full.txt`,
      },
      stats,
      skills,
      process: steps,
      services: services.map((s) => ({ ...s, url: `${site.url}/services#${s.id}` })),
      solutions: solutions.map((s) => ({
        slug: s.slug,
        name: s.name,
        short: s.short,
        url: `${site.url}/solutions/${s.slug}`,
        builds: s.builds,
        project: s.project,
      })),
      projects: projects.map((p) => ({
        slug: p.slug,
        name: p.name,
        title: p.title,
        category: p.category,
        summary: p.summary,
        outcome: p.outcome,
        stack: p.stack,
        metrics: p.metrics,
        liveUrl: p.live ?? null,
        caseStudyUrl: `${site.url}/work/${p.slug}`,
      })),
      integrations: integrationGroups.map((g) => ({
        id: g.id,
        name: g.name,
        short: g.short,
        url: `${site.url}/integrations#${g.id}`,
        items: g.items,
      })),
      faqs,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
