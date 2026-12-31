import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import ProjectPreview from "@/components/ProjectPreview";
import ErrorBoundary from "@/components/ErrorBoundary";
import { GithubIcon } from "@/components/Icons";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { getProject, projects } from "@/lib/projects";
import { getPost } from "@/lib/blog";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title} — Case Study`,
    description: `${p.summary} ${p.outcome}`.slice(0, 160),
    keywords: [p.name, p.category, ...p.stack],
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      url: `/work/${p.slug}`,
      type: "article",
      title: p.title,
      description: p.summary,
      publishedTime: `${p.year}-01-01`,
      images: [{ url: `/work/${p.slug}/opengraph-image`, width: 1200, height: 630, alt: `${p.name} case study by Mitravya` }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.summary, images: [`/work/${p.slug}/opengraph-image`] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const related = p.relatedPost ? await getPost(p.relatedPost) : null;

  return (
    <>
      <PageHero
        crumbs={[{ name: "Work", href: "/work" }, { name: p.name, href: `/work/${p.slug}` }]}
        eyebrow={`${p.category}${p.flagship ? " · Flagship" : ""} · ${p.year}`}
        title={p.name}
        accent="case study."
        text={p.summary}
      >
        <Reveal delay={0.1} className="mt-9 flex flex-wrap gap-3">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener" className="btn-primary">{p.kind === "client" ? "Visit live site" : "Open live demo"} <ArrowUpRight className="h-4 w-4" /></a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener" className="btn-ghost"><GithubIcon className="h-4 w-4" /> Source code</a>
          )}
          <Link href="/book-demo" className="btn-ghost">Book a walkthrough</Link>
        </Reveal>
      </PageHero>

      <section className="container-x mt-8">
        <Reveal>
          <TiltCard className="rounded-[2.5rem]" intensity={4}>
            <div className="ring-gradient relative h-[420px] overflow-hidden rounded-[2.5rem] sm:h-[560px]">
              <ErrorBoundary label="The live preview"><ProjectPreview project={p} index={idx} interactive /></ErrorBoundary>
            </div>
          </TiltCard>
        </Reveal>
      </section>

      <section className="container-x mt-12 grid gap-5 sm:grid-cols-3">
        {p.metrics.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.06} className="ring-gradient rounded-[1.75rem] bg-ink-2 p-8">
            <p className="text-5xl font-semibold tracking-tight text-white">{m.value}</p>
            <p className="mt-2 text-sm text-fog">{m.label}</p>
          </Reveal>
        ))}
      </section>

      {p.result && (
        <section className="container-x mt-12">
          <div className="ring-gradient rounded-[1.75rem] bg-ink-2 p-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">What changed</h2>
            <p className="mt-3 text-xl leading-relaxed text-white">{p.result}</p>
          </div>
        </section>
      )}

      {p.clientQuote && (
        <section className="container-x mt-12">
          <figure className="rounded-[1.75rem] border border-gold/40 bg-gold/5 p-8">
            <blockquote className="font-display text-2xl leading-snug text-white">“{p.clientQuote.text}”</blockquote>
            <figcaption className="mt-4 text-sm text-fog">— {p.clientQuote.by}, {p.clientQuote.role}</figcaption>
          </figure>
        </section>
      )}

      <section className="container-x mt-24 grid gap-14 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-8">
          {[
            { h: "The challenge", t: p.challenge },
            { h: "The solution", t: p.solution },
            { h: "Key engineering decision", t: p.decision },
            { h: "Outcome", t: p.outcome },
          ].map((b) => (
            <Reveal key={b.h}>
              <h2 className="font-display text-4xl italic text-white">{b.h}</h2>
              <p className="mt-5 text-lg leading-relaxed text-fog">{b.t}</p>
            </Reveal>
          ))}
          <Reveal>
            <h2 className="font-display text-4xl italic text-white">Features</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 text-white/90">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet/20"><Check className="h-3.5 w-3.5 text-violet" /></span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-5">
            <div className="ring-gradient rounded-[1.75rem] bg-ink-2 p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-fog">Tech stack</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => <li key={s} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/85">{s}</li>)}
              </ul>
            </div>
            {related && (
              <Link href={`/blog/${related.slug}`} className="ring-gradient group block rounded-[1.75rem] bg-ink-2 p-7 hover:bg-ink-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fog">Read the deep-dive</p>
                <p className="mt-3 font-semibold text-white">{related.title}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-cyan">Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            )}
          </div>
        </aside>
      </section>

      <nav aria-label="More projects" className="container-x mt-24 grid gap-5 sm:grid-cols-2">
        <Link href={`/work/${prev.slug}`} className="group rounded-[1.75rem] border border-white/[0.07] p-7 hover:border-white/20">
          <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-fog"><ArrowLeft className="h-4 w-4" /> Previous</span>
          <span className="mt-3 block text-2xl font-semibold text-white">{prev.name}</span>
        </Link>
        <Link href={`/work/${next.slug}`} className="group rounded-[1.75rem] border border-white/[0.07] p-7 text-right hover:border-white/20">
          <span className="flex items-center justify-end gap-2 text-xs uppercase tracking-[0.2em] text-fog">Next <ArrowRight className="h-4 w-4" /></span>
          <span className="mt-3 block text-2xl font-semibold text-white">{next.name}</span>
        </Link>
      </nav>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${site.url}/work/${p.slug}#article`,
              headline: p.title,
              name: p.title,
              description: p.summary,
              url: `${site.url}/work/${p.slug}`,
              image: `${site.url}${p.screenshot ?? `/work/${p.slug}/opengraph-image`}`,
              datePublished: `${p.year}-01-01`,
              dateModified: `${p.year}-01-01`,
              author: { "@id": `${site.url}/#founder` },
              creator: { "@id": `${site.url}/#founder` },
              publisher: { "@id": `${site.url}/#organization` },
              mainEntityOfPage: `${site.url}/work/${p.slug}`,
              keywords: p.stack.join(", "),
              ...(p.live ? { sameAs: p.live } : {}),
            },
          ],
        }}
      />
      <CTA title={`Want a product like ${p.name}?`} />
    </>
  );
}
