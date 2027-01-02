import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { process } from "@/lib/services";
import { markets, site, team } from "@/lib/site";

const title = "How We Work: Process, Security & Code Ownership | Mitravya";
const description =
  "How Mitravya delivers: a free discovery call, fixed-price proposal, weekly demos, security built in, and full code ownership. Remote team serving the USA, UK, Canada, Australia, UAE and Singapore.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/how-we-work" },
  openGraph: { type: "website", url: "/how-we-work", siteName: site.name, title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "How Mitravya works" }] },
};

// Only practices that are actually in place on this site and in our projects.
const security = [
  "Security headers and a strict content security policy",
  "Rate limiting and CAPTCHA on public forms",
  "Optional two-step (authenticator app) login for admin panels",
  "A log of who changed what in admin areas",
  "Input validation on the server, not just in the browser",
  "Dependency and secret scanning in our build pipeline",
  "No shared passwords: secrets live in environment variables, never in code",
];

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "How we work", href: "/how-we-work" }]}
        eyebrow="How we work"
        title="A process you can"
        accent="check."
        text="A founder-led remote team. You talk to the people building your site, see progress every week and own everything when we finish."
      >
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
          <Link href="/book-demo" className="btn-primary">Book a free call <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="/pricing" className="btn-ghost">See pricing</Link>
        </div>
      </PageHero>

      <section className="container-x mt-24">
        <SectionHeading eyebrow="Process" title="From first call to" accent="launch." />
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08} className="rounded-[1.75rem] border border-white/[0.07] p-7">
              <span className="font-mono text-xs text-fog">STEP {p.step}</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-28 grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Security" title="Security is part of" accent="the build." />
          <ul className="mt-8 space-y-3">
            {security.map((s) => (
              <li key={s} className="flex gap-3 text-fog"><Check className="mt-1 h-4 w-4 shrink-0 text-cyan" /> {s}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-fog">We do not offer formal compliance certification (such as HIPAA, SOC 2 or PCI). If you need one, we will say so and work with your specialist.</p>
        </div>
        <div>
          <SectionHeading eyebrow="Ownership" title="You own" accent="everything." />
          <ul className="mt-8 space-y-3">
            {[
              "Source code and repository are yours once the project is paid for",
              "Hosting and deployment accounts are in your name",
              "A written proposal with scope, milestones and price before work starts",
              "Confidentiality: we can sign your NDA before you share details",
              "A handover session and written notes when we finish",
            ].map((s) => (
              <li key={s} className="flex gap-3 text-fog"><Check className="mt-1 h-4 w-4 shrink-0 text-violet" /> {s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x mt-28 grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="The team" title="Who builds" accent="your project." />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {team.map((m) => (
              <li key={m.role} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
                <p className="text-sm font-semibold text-white">{m.role}</p>
                <p className="mt-1 text-xs leading-relaxed text-fog">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="Time zones" title="Calls in" accent="your hours." />
          <p className="mt-6 leading-relaxed text-fog">We work from Jaipur, India (IST, UTC+5:30). Discovery calls and weekly demos are scheduled inside your working day. Between calls we communicate in writing and on a live preview link, so nothing waits for us to be online at the same time.</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {markets.map((m) => <li key={m.code} className="rounded-full border border-white/10 px-3 py-1 text-xs text-fog">{m.name}</li>)}
          </ul>
        </div>
      </section>

      <CTA title="Start with a free call" />
    </>
  );
}
