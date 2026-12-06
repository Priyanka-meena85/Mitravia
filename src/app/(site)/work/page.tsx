import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work — Case Studies & Live Projects",
  description:
    "Case studies of live platforms built by Mitravia: AroClin clinic portal, KaamMitra marketplace, ForgeFlow AEO engine, AI content automation, RestoNexa restaurant OS, The Optical Hub and RentMitraa.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Work", href: "/work" }]}
        eyebrow={`${projects.length} live projects`}
        title="Work that's live, not"
        accent="mock-ups."
        text="Every project below is deployed and running. Open the live demo, read the case study, or book a walkthrough."
      />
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
          name: "Mitravia — Work",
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
