import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { groupedProjects, projects } from "@/lib/projects";
import { ProjectIcon } from "@/components/MenuIcons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Mitravya Work – Live Web Apps, SaaS Platforms & Case Studies",
  },
  description:
    "Explore live products and case studies engineered by Mitravya, grouped by category: AroClin clinic portal, KaamMitra marketplace, Padavo export milestones, ForgeFlow AEO engine, alumni and welfare platform, CRMs, RestoNexa, The Optical Hub, RentMitraa and more.",
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    url: "/work",
    siteName: site.name,
    title: "Mitravya Work – Live Web Apps, SaaS Platforms & Case Studies",
    description:
      "Case studies and live deployments by Mitravya across healthcare, marketplaces, industrial AEO, hospitality, retail, and PropTech.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mitravya Work & Case Studies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mitravya Work – Live Web Apps, SaaS Platforms & Case Studies",
    description:
      "Live web apps, SaaS platforms, and engineering case studies built by Mitravya.",
    images: ["/opengraph-image"],
  },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Work", href: "/work" }]}
        eyebrow={`${projects.length} live Mitravya projects`}
        title="Work built by Mitravya — live, not"
        accent="mock-ups."
        text="Every Mitravya product below is deployed and running in production. Inspect the live demo, read the architecture case study, or customize one for your business."
      >
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
          <Link href="/book-demo" className="btn-primary">Book a live walkthrough <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="/services" className="btn-ghost">Explore services</Link>
          <Link href="/custom-web-development" className="btn-ghost">Build something custom</Link>
        </div>
      </PageHero>
      <nav aria-label="Project categories" className="container-x mt-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {groupedProjects.map((g) => (
          <a key={g.id} href={`#${g.id}`} className="btn-ghost shrink-0 !px-4 !py-2 !text-xs">
            {g.label} <span className="text-fog">{g.projects.length}</span>
          </a>
        ))}
      </nav>
      {groupedProjects.map((g) => (
        <section key={g.id} id={g.id} className="container-x mt-14 scroll-mt-28">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet/25 to-cyan/10 text-white ring-1 ring-white/10">
              <ProjectIcon name={g.icon} className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{g.label}</h2>
              <p className="text-sm text-fog">{g.blurb}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {g.projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <ProjectCard p={p} index={projects.indexOf(p)} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Mitravya — Work",
          url: `${site.url}/work`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: groupedProjects.flatMap((g) => g.projects).map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${site.url}/work/${p.slug}`,
              name: p.title,
            })),
          },
        }}
      />
      <CTA title="Want something like this?" />
    </>
  );
}
