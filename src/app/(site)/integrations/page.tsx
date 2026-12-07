import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { IconTile, IntegrationIcon } from "@/components/MenuIcons";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { integrationGroups } from "@/lib/integrations";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Integrations — WhatsApp, Payments, Auth, SEO APIs & More",
  description:
    "Integrations Mitravya builds into web apps: WhatsApp automation, AI assistants, Firebase and JWT auth, UPI payments, MongoDB and PostgreSQL, Search Console and Ahrefs APIs, Vercel and your CRM or ERP.",
  path: "/integrations",
});

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Integrations", href: "/integrations" }]}
        eyebrow="Integrations"
        title="Everything connects to"
        accent="everything."
        text="Real products need to talk to WhatsApp, payment systems, search tools and your existing software. These are the integrations we’ve already built — and if yours isn’t here, we’ll build the bridge."
      />

      <section className="container-x mt-6 space-y-5">
        {integrationGroups.map((g, i) => (
          <Reveal key={g.id}>
            <article id={g.id} className="ring-gradient grid scroll-mt-28 gap-8 rounded-[2rem] bg-ink-2 p-8 md:grid-cols-12 md:p-10">
              <div className="md:col-span-4">
                <IconTile size="h-12 w-12"><IntegrationIcon name={g.icon} className="h-5 w-5" /></IconTile>
                <p className="mt-5 font-mono text-xs text-fog">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white">{g.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-fog">{g.description}</p>
                {g.seenIn.length > 0 && (
                  <p className="mt-5 flex flex-wrap items-center gap-2 text-xs text-fog">
                    Used in:
                    {g.seenIn.map((slug) => {
                      const p = getProject(slug);
                      return p ? (
                        <Link key={slug} href={`/work/${slug}`} className="rounded-full border border-white/10 px-2.5 py-1 text-white/80 hover:border-white/30">{p.name}</Link>
                      ) : null;
                    })}
                  </p>
                )}
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 md:col-span-8">
                {g.items.map((it) => (
                  <li key={it.name} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                    <p className="font-medium text-white">{it.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-fog">{it.text}</p>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="container-x mt-16">
        <Reveal className="rounded-[2rem] border border-dashed border-violet/40 bg-violet/[0.05] p-10 text-center">
          <p className="hand text-3xl text-gold">Need something not listed?</p>
          <p className="mx-auto mt-3 max-w-xl text-fog">Send us the tool or API you use. If it can be reached over the web, we can integrate it.</p>
          <Link href="/contact" className="btn-primary mt-6">Ask about an integration <ArrowUpRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${site.name} — Integrations`,
          url: `${site.url}/integrations`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: integrationGroups.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.name, url: `${site.url}/integrations#${g.id}` })),
          },
        }}
      />
      <CTA title="Let's connect your tools" />
    </>
  );
}
