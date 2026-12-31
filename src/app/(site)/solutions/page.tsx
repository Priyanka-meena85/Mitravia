import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import SectionHeading from "@/components/SectionHeading";
import { IconTile, IntegrationIcon, SolutionIcon } from "@/components/MenuIcons";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { solutions } from "@/lib/solutions";
import { integrationGroups } from "@/lib/integrations";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Solutions by Industry — Clinics, Marketplaces, Restaurants & More",
  description:
    "Web software for clinics, service marketplaces, restaurants, retail, real estate, industry and startups — each backed by a working demo or client product. Don't see your industry? We build custom web products too.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Solutions", href: "/solutions" }]}
        eyebrow="Solutions by industry"
        title="Working demos and client products,"
        accent="made for you."
        text="Pick the industry closest to yours and see a working demo or client product that already solves it. Then we tailor it — or build something entirely new."
      />

      <section className="container-x mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {solutions.map((s, i) => {
          const p = s.project ? getProject(s.project) : undefined;
          return (
            <Reveal key={s.slug} delay={(i % 4) * 0.06}>
              <TiltCard className="rounded-[1.75rem]" intensity={7}>
                <Link href={`/solutions/${s.slug}`} className="ring-gradient group flex h-full flex-col rounded-[1.75rem] bg-ink-2 p-7 transition-colors hover:bg-ink-3">
                  <span style={{ transform: "translateZ(30px)" }}>
                    <IconTile size="h-12 w-12"><SolutionIcon name={s.icon} className="h-5 w-5" /></IconTile>
                  </span>
                  <h2 className="mt-6 text-xl font-semibold text-white">{s.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-fog">{s.short}</p>
                  {p && <p className="mt-4 text-xs text-gold">{p.kind === "client" ? "Client product" : "Demo"}: {p.name}</p>}
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-white/80">
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          );
        })}
      </section>

      {/* Custom banner */}
      <section className="container-x mt-20">
        <Reveal>
          <div className="ring-gradient relative overflow-hidden rounded-[2.5rem] bg-ink-2 p-10 sm:p-14">
            <div aria-hidden className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet/25 blur-[100px]" />
            <div aria-hidden className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-cyan/15 blur-[100px]" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="hand text-3xl text-gold">Your industry isn’t listed?</p>
                <h2 className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  We build <span className="font-display font-normal italic text-gradient">custom</span>, from scratch.
                </h2>
                <p className="mt-5 max-w-xl leading-relaxed text-fog">
                  Everything above started as someone’s unique problem. Bring yours — a school, a gym, a logistics team, an NGO, a brand-new idea — and we’ll design, build and launch a web product made only for you.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/custom-web-development" className="btn-primary"><Sparkles className="h-4 w-4" /> Explore custom builds</Link>
                <Link href="/book-demo" className="btn-ghost">Tell me your idea <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-x mt-32">
        <SectionHeading eyebrow="Works with your stack" title="Plugs into the tools you" accent="already use." text="From WhatsApp and payments to Search Console and your CRM — these are the integrations behind our demos and client products." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {integrationGroups.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.05}>
              <Link href={`/integrations#${g.id}`} className="group flex h-full items-start gap-4 rounded-[1.5rem] border border-white/[0.07] p-5 transition hover:border-white/25">
                <IconTile><IntegrationIcon name={g.icon} /></IconTile>
                <span>
                  <span className="block font-medium text-white">{g.name}</span>
                  <span className="text-sm text-fog">{g.short}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${site.name} — Solutions by industry`,
          url: `${site.url}/solutions`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: solutions.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${site.url}/solutions/${s.slug}` })),
          },
        }}
      />
      <CTA title="Let's talk about your industry" />
    </>
  );
}
