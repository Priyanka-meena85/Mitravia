import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { IconTile, IntegrationIcon, SolutionIcon } from "@/components/MenuIcons";
import { getSolution, solutions } from "@/lib/solutions";
import { getProject, projects } from "@/lib/projects";
import { getIntegration } from "@/lib/integrations";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    keywords: s.keywords,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    alternates: { canonical: `/solutions/${s.slug}` },
    openGraph: {
      type: "website",
      url: `/solutions/${s.slug}`,
      title: s.metaTitle,
      description: s.metaDescription,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: s.metaTitle }],
    },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription, images: ["/opengraph-image"] },
  };
}

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const project = s.project ? getProject(s.project) : undefined;
  const extraProjects = (s.moreProjects ?? []).map((slug) => getProject(slug)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const pIndex = project ? projects.findIndex((p) => p.slug === project.slug) : 0;
  const groups = s.integrations.map(getIntegration).filter((g): g is NonNullable<typeof g> => Boolean(g));
  const others = solutions.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ name: "Solutions", href: "/solutions" }, { name: s.name, href: `/solutions/${s.slug}` }]}
        eyebrow={s.name}
        title={s.headline}
        accent={s.accent}
        text={s.intro}
      >
        <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
          <Link href="/book-demo" className="btn-primary">Book a free demo <ArrowUpRight className="h-4 w-4" /></Link>
          {project && <Link href={`/work/${project.slug}`} className="btn-ghost">See {project.name} <ArrowRight className="h-4 w-4" /></Link>}
        </div>
      </PageHero>

      <section className="container-x mt-6 grid gap-5 md:grid-cols-3">
        {s.problems.map((p, i) => (
          <Reveal key={p} delay={i * 0.07} className="rounded-[1.75rem] border border-white/[0.07] p-7">
            <span className="hand text-3xl text-gold">{i + 1}.</span>
            <p className="mt-2 leading-relaxed text-white/90">{p}</p>
          </Reveal>
        ))}
      </section>

      <section className="container-x mt-28 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="What we build" title="Everything this" accent="needs." text="Every project is tailored — this is the foundation we start from." />
          <Reveal delay={0.1}>
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 text-sm text-fog">
              <IconTile size="h-10 w-10"><SolutionIcon name={s.icon} className="h-5 w-5" /></IconTile>
              Custom-tailored to your workflow, branding and data.
            </div>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7">
          <ul className="grid gap-3 sm:grid-cols-2">
            {s.builds.map((b) => (
              <li key={b} className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 text-white/90">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet/20"><Check className="h-3.5 w-3.5 text-violet" /></span>
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {project && (
        <section className="container-x mt-28 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={project.kind === "client" ? "Client product" : "Working demo"} title="See it working:" accent={project.name} text={project.outcome} />
            <ul className="mt-8 grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <li key={m.label} className="rounded-2xl border border-white/[0.07] p-4">
                  <p className="text-3xl font-semibold text-white">{m.value}</p>
                  <p className="mt-1 text-xs text-fog">{m.label}</p>
                </li>
              ))}
            </ul>
          </div>
          <Reveal><ProjectCard p={project} index={pIndex} /></Reveal>
        </section>
      )}

      {extraProjects.length > 0 && (
        <section className="container-x mt-28">
          <SectionHeading eyebrow="More of our work" title="Related projects" accent="to explore." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {extraProjects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <ProjectCard p={p} index={projects.indexOf(p)} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {groups.length > 0 && (
        <section className="container-x mt-28">
          <SectionHeading eyebrow="Integrations" title="Connects with" accent="what you use." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g, i) => (
              <Reveal key={g.id} delay={i * 0.06}>
                <Link href={`/integrations#${g.id}`} className="group flex h-full flex-col rounded-[1.5rem] border border-white/[0.07] p-6 transition hover:border-white/25">
                  <IconTile><IntegrationIcon name={g.icon} /></IconTile>
                  <p className="mt-5 font-medium text-white">{g.name}</p>
                  <p className="mt-1 text-sm text-fog">{g.short}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="container-x mt-28 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionHeading eyebrow="FAQ" title="Common" accent="questions." /></div>
        <Reveal className="lg:col-span-8"><Faq items={s.faqs} /></Reveal>
      </section>

      <section className="container-x mt-28">
        <h2 className="text-3xl font-semibold text-white">Other <span className="font-display font-normal italic text-gradient">solutions</span></h2>
        <div className="mt-8 grid gap-5 md:grid-cols-4">
          {others.map((o) => (
            <Link key={o.slug} href={`/solutions/${o.slug}`} className="ring-gradient group flex flex-col rounded-[1.5rem] bg-ink-2 p-6 transition-colors hover:bg-ink-3">
              <IconTile><SolutionIcon name={o.icon} /></IconTile>
              <p className="mt-4 font-medium text-white">{o.name}</p>
              <p className="mt-1 text-sm text-fog">{o.short}</p>
            </Link>
          ))}
          <Link href="/custom-web-development" className="group flex flex-col justify-between rounded-[1.5rem] border border-violet/30 bg-gradient-to-br from-violet/15 to-cyan/10 p-6 transition hover:border-violet/60">
            <Sparkles className="h-6 w-6 text-gold" />
            <div>
              <p className="hand text-2xl text-gold">Something else?</p>
              <p className="mt-1 font-medium text-white">Custom web development</p>
            </div>
          </Link>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${site.url}/solutions/${s.slug}#service`,
              name: s.metaTitle,
              serviceType: s.name,
              description: s.metaDescription,
              url: `${site.url}/solutions/${s.slug}`,
              provider: { "@id": `${site.url}/#organization` },
              areaServed: ["IN", "Worldwide"],
            },
            {
              "@type": "FAQPage",
              "@id": `${site.url}/solutions/${s.slug}#faq`,
              mainEntity: s.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            },
          ],
        }}
      />
      <CTA title={`Build your ${s.name.split(" ")[0].toLowerCase()} product`} />
    </>
  );
}
