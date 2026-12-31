import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote } from "@/components/Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { clientProjects } from "@/lib/projects";

/** Short problem / build / result stories for real client products. Result and quote stay hidden until they are filled in. */
export default function ClientStories() {
  const stories = clientProjects.filter((p) => p.built);
  return (
    <section id="client-stories" className="container-x mt-36 scroll-mt-28">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Client stories"
          title="Real problems,"
          accent="working products."
          text="What each client needed, and what we built for them."
        />
        <Reveal>
          <Link href="/work#client-products" className="btn-ghost shrink-0">All client work <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </div>
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {stories.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <article className="ring-gradient flex h-full flex-col rounded-[1.75rem] bg-ink-2 p-8">
              <h3 className="text-2xl font-semibold tracking-tight text-white">{p.name}</h3>
              {p.clientType && <p className="mt-1 text-sm text-gold">{p.clientType}</p>}
              <dl className="mt-6 space-y-5">
                {[
                  { term: "The problem", text: p.challenge },
                  { term: "What we built", text: p.built },
                  { term: "What changed", text: p.result },
                ].map((row) =>
                  row.text ? (
                    <div key={row.term}>
                      <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">{row.term}</dt>
                      <dd className="mt-2 leading-relaxed text-fog">{row.text}</dd>
                    </div>
                  ) : null
                )}
              </dl>
              {p.clientQuote && (
                <figure className="mt-6 border-t border-white/[0.07] pt-6">
                  <Quote className="h-5 w-5 text-violet" />
                  <blockquote className="mt-3 font-display text-xl leading-snug text-white">“{p.clientQuote.text}”</blockquote>
                  <figcaption className="mt-3 text-sm text-fog">{p.clientQuote.by}, {p.clientQuote.role}</figcaption>
                </figure>
              )}
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-8 text-sm font-medium">
                <Link href={`/work/${p.slug}`} aria-label={`Read the ${p.name} case study`} className="inline-flex min-h-11 items-center gap-1.5 text-white hover:text-cyan">
                  Read case study <ArrowRight className="h-4 w-4" />
                </Link>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener" aria-label={`Visit the ${p.name} website`} className="inline-flex min-h-11 items-center gap-1.5 text-fog hover:text-white">
                    Visit site <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
