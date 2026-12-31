import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Minus, Sparkles } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { customIdeas } from "@/lib/solutions";
import { process as steps } from "@/lib/services";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Custom Web Development — Built From Scratch For Your Business",
  description:
    "Custom web application development in India: tell us your idea and we design, build and launch it — portals, SaaS, internal tools, booking systems and more. Next.js, Node.js, SEO and security built in.",
  keywords: ["custom web development", "custom web application development", "bespoke software development India", "build a web app for my business"],
  path: "/custom-web-development",
});

const faqs = [
  {
    q: "What if my idea doesn't match any of your existing projects?",
    a: "That's exactly what custom development is for. Our client products started as someone's unique problem. We scope your idea from scratch, design it around your workflow and build it with the same Next.js and Node.js stack.",
  },
  {
    q: "Do I have to pick a template or a fixed package?",
    a: "No. Nothing is templated. After a free discovery call you receive a scoped proposal with milestones, a timeline and a fixed price for what we agreed to build.",
  },
  {
    q: "Can you take over or improve a website that already exists?",
    a: "Yes. We can audit, fix performance and SEO, add features, or rebuild the parts that hold you back — without throwing away what already works.",
  },
  {
    q: "How long does a custom project take?",
    a: "Marketing sites usually take 2–3 weeks, and most custom web apps and MVPs take 6–10 weeks. You see a live preview every week.",
  },
  {
    q: "Will I own the code?",
    a: "Yes — full ownership of the source code, repository and hosting accounts once the project is paid for.",
  },
];

const compare = [
  ["Fits your exact workflow", false, true],
  ["Your branding, not a template's", false, true],
  ["No monthly per-seat fees", false, true],
  ["Scales with your business", false, true],
  ["Launches in a day", true, false],
];

export default function CustomPage() {
  const examples = projects.filter((p) => p.flagship).slice(0, 3);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Custom web development", href: "/custom-web-development" }]}
        eyebrow="Built from scratch"
        title="Got an idea nobody’s built yet?"
        accent="Let’s build it."
        text="Mitravya isn’t limited to the products you see here. Tell us the problem — we’ll design, build and launch a web product made only for your business."
      >
        <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
          <Link href="/book-demo" className="btn-primary"><Sparkles className="h-4 w-4" /> Share your idea</Link>
          <Link href="/work" className="btn-ghost">See what we’ve built <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </PageHero>

      <section className="container-x mt-6">
        <SectionHeading eyebrow="What you can ask for" title="If it runs in a browser," accent="we can build it." />
        <div className="mt-10 flex flex-wrap gap-3">
          {customIdeas.map((idea, i) => (
            <Reveal key={idea} delay={(i % 6) * 0.04}>
              <span className="inline-block rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm text-white/90 transition hover:border-violet/50 hover:bg-violet/10">{idea}</span>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <span className="inline-block rounded-full border border-dashed border-gold/50 px-5 py-3 text-sm text-gold">…or something nobody’s thought of yet</span>
          </Reveal>
        </div>
      </section>

      <section className="container-x mt-28 grid items-start gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Why custom" title="Off-the-shelf is fast." accent="Custom is yours." text="Templates and SaaS tools are great until your process doesn't fit them. Custom software bends to you." />
        </div>
        <Reveal className="ring-gradient overflow-hidden rounded-[2rem] bg-ink-2">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.07] text-xs uppercase tracking-[0.16em] text-fog">
                <th className="px-6 py-4 font-medium"><span className="sr-only">Feature</span></th>
                <th className="px-4 py-4 font-medium">Template</th>
                <th className="px-4 py-4 font-medium text-white">Custom</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {compare.map(([label, tpl, custom]) => (
                <tr key={label as string}>
                  <td className="px-6 py-4 text-white/90">{label as string}</td>
                  <td className="px-4 py-4">{tpl ? <Check className="h-4 w-4 text-violet" aria-label="Yes" /> : <Minus className="h-4 w-4 text-fog" aria-label="No" />}</td>
                  <td className="px-4 py-4">{custom ? <Check className="h-4 w-4 text-violet" aria-label="Yes" /> : <Minus className="h-4 w-4 text-fog" aria-label="No" />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      <section className="container-x mt-28">
        <SectionHeading eyebrow="How it works" title="From first chat to" accent="launch day." align="center" />
        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {steps.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08} className="rounded-[1.75rem] border border-white/[0.07] p-7">
              <span className="hand text-4xl text-gold">{p.step}</span>
              <h3 className="mt-3 text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-28">
        <SectionHeading eyebrow="Built from scratch" title="Every one started as a" accent="blank page." text="Working demos and client products, each designed around one specific problem." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {examples.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}><ProjectCard p={p} index={i} /></Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-28 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionHeading eyebrow="FAQ" title="Custom build" accent="questions." /></div>
        <Reveal className="lg:col-span-8"><Faq items={faqs} /></Reveal>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Custom Web Development",
          serviceType: "Custom web application development",
          description: metadata.description,
          url: `${site.url}/custom-web-development`,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: ["IN", "Worldwide"],
        }}
      />
      <CTA title="Tell us what you want to build" text="Book a free 30-minute call. Describe your idea in plain words — we'll tell you honestly how we'd build it and what it would take." />
    </>
  );
}
