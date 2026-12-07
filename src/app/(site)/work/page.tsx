import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Mitravya Work – Live Web Apps, SaaS Platforms & Case Studies",
  },
  description:
    "Explore live products and case studies engineered by Mitravya: AroClin clinic portal, KaamMitra marketplace, ForgeFlow AEO engine, AI content automation, RestoNexa restaurant OS, The Optical Hub, and RentMitraa.",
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
      <section className="container-x mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.08}>
            <ProjectCard p={p} index={i} />
          </Reveal>
        ))}
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Mitravya — Work",
          url: `${site.url}/work`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((p, i) => ({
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
