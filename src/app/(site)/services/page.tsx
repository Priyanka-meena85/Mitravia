import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import SectionHeading from "@/components/SectionHeading";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { services, process } from "@/lib/services";
import { faqs, site, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Mitravya Services – Custom Web Development, SaaS & Technical SEO",
  },
  description:
    "Mitravya engineering services: full-stack Next.js & Node.js web apps, custom SaaS MVPs, technical SEO and programmatic content, Core Web Vitals optimization, AI automation, and security hardening.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    siteName: site.name,
    title: "Mitravya Services – Custom Web Development, SaaS & Technical SEO",
    description:
      "Full-stack Next.js & Node.js development, custom SaaS builds, technical SEO, Core Web Vitals optimization, AI automation, and security hardening by Mitravya.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mitravya Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mitravya Services – Custom Web Development, SaaS & Technical SEO",
    description:
      "Full-stack Next.js & Node.js development, custom SaaS builds, technical SEO, AI automation, and security hardening by Mitravya.",
    images: ["/opengraph-image"],
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        eyebrow="Mitravya Services"
        title="Engineering by Mitravya that moves"
        accent="the needle."
        text="From a custom web build to a proven SaaS platform tailored around your workflow. Pick a focused capability or partner with Mitravya end-to-end."
      >
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
          <Link href="/book-demo" className="btn-primary">Discuss your scope <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="/work" className="btn-ghost">See live work</Link>
          <Link href="/about-mitravya" className="btn-ghost">About Mitravya</Link>
        </div>
      </PageHero>

      <section className="container-x mt-10 space-y-5">
        {services.map((s, i) => (
          <Reveal key={s.id}>
            <article id={s.id} className="ring-gradient group grid scroll-mt-28 gap-8 rounded-[2rem] bg-ink-2 p-8 transition-colors hover:bg-ink-3 md:grid-cols-12 md:p-12">
              <div className="md:col-span-1">
                <span className="font-display text-3xl italic text-gold">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="md:col-span-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet/30 to-cyan/10 text-white ring-1 ring-white/10 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <ServiceIcon name={s.icon} />
                </span>
                <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white">{s.title}</h2>
                <p className="mt-4 leading-relaxed text-fog">{s.description}</p>
              </div>
              <div className="md:col-span-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-fog">What you get</h3>
                <ul className="mt-5 space-y-3">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 text-white/90">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-violet/20"><Check className="h-3.5 w-3.5 text-violet" /></span>
                      {d}
                    </li>
                  ))}
                </ul>
                <Link href="/book-demo" className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-cyan">
                  Discuss this service <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
            <JsonLd
              data={{
                "@context": "https://schema.org",
                "@type": "Service",
                name: s.title,
                description: s.description,
                provider: { "@id": `${site.url}/#organization` },
                areaServed: ["IN", "Worldwide"],
                url: `${site.url}/services#${s.id}`,
              }}
            />
          </Reveal>
        ))}
      </section>

      <section className="container-x mt-36">
        <SectionHeading eyebrow="Our stack" title="Modern, proven" accent="technology." align="center" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skills).map(([group, items], i) => (
            <Reveal key={group} delay={i * 0.06} className="ring-gradient rounded-[1.75rem] bg-ink-2 p-7">
              <h3 className="font-display text-2xl italic text-white">{group}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((x) => (
                  <li key={x} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-fog">{x}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-36">
        <SectionHeading eyebrow="Process" title="How an engagement" accent="runs." />
        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08} className="rounded-[1.75rem] border border-white/[0.07] p-7">
              <span className="font-mono text-xs text-fog">STEP {p.step}</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-36">
        <SectionHeading eyebrow="Pricing" title="Clear pricing," accent="no surprises." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { h: "Marketing websites", t: "Start well under ₹1 lakh, depending on pages and features." },
            { h: "Web apps & SaaS MVPs", t: "Priced per milestone, so you pay as each part is delivered." },
            { h: "Fixed proposal", t: "After a free demo call you get an itemised, fixed-price proposal." },
          ].map((c, i) => (
            <Reveal key={c.h} delay={i * 0.08} className="rounded-[1.75rem] border border-white/[0.07] p-7">
              <h3 className="text-lg font-semibold text-white">{c.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{c.t}</p>
            </Reveal>
          ))}
        </div>
        <Link href="/book-demo" className="btn-primary mt-8 inline-flex">Get a fixed quote <ArrowUpRight className="h-4 w-4" /></Link>
      </section>

      <section className="container-x mt-36 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title="Before you" accent="ask." />
        </div>
        <Reveal className="lg:col-span-8"><Faq items={faqs} /></Reveal>
      </section>

      <CTA title="Let's scope your project" />
    </>
  );
}
