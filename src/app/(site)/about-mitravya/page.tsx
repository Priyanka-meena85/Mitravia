import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, ShieldCheck, Sparkles, Zap } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { site, stats } from "@/lib/site";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: {
    absolute: "About Mitravya – Brand Story, Philosophy & Engineering Studio",
  },
  description:
    "Discover Mitravya, the custom web development and SaaS engineering studio founded by Priyanka Meena in Jaipur, India — built on direct collaboration, speed, and security.",
  alternates: { canonical: "/about-mitravya" },
  openGraph: {
    type: "website",
    url: "/about-mitravya",
    siteName: site.name,
    title: "About Mitravya – Brand Story, Philosophy & Engineering Studio",
    description:
      "Discover Mitravya, the custom web development and SaaS engineering studio founded by Priyanka Meena in Jaipur, India.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "About Mitravya – Product Engineering Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Mitravya – Brand Story, Philosophy & Engineering Studio",
    description:
      "Discover Mitravya, the custom web development and SaaS engineering studio founded by Priyanka Meena.",
    images: ["/opengraph-image"],
  },
};

const pillars = [
  {
    Icon: Code2,
    title: "Founder-Led, Team-Delivered",
    text: "You speak directly with founder Priyanka Meena from scoping call to production deploy, while a dedicated backend engineer, security engineer and social media manager build, secure and promote your product. No middle layers, no lost requirements.",
  },
  {
    Icon: Zap,
    title: "Performance & Search Visibility",
    text: "Every Mitravya web product ships with server rendering, clean semantic headings, Schema.org JSON-LD, XML sitemaps, and Core Web Vitals targets.",
  },
  {
    Icon: ShieldCheck,
    title: "Security & State Integrity",
    text: "Role-isolated portals, server-enforced workflows, ownership checks, and hardened session design come built in from day one.",
  },
  {
    Icon: Sparkles,
    title: "Full Source Ownership",
    text: "You own the code repository, database schemas, and cloud deployment accounts outright — zero proprietary lock-in or per-seat SaaS rent.",
  },
];

export default function AboutMitravyaPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About Mitravya", href: "/about-mitravya" }]}
        eyebrow="About Mitravya"
        title="About Mitravya — built like a"
        accent="trusted partner."
        text="Named from 'Mitra' (friend), Mitravya is a product engineering studio in Jaipur, India crafting custom web applications, SaaS platforms, and search-ready digital systems."
      >
        <Reveal delay={0.1} className="mt-9 flex flex-wrap gap-3">
          <Link href="/book-demo" className="btn-primary">Book a free 30-min call <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="/work" className="btn-ghost">Explore {projects.length} live products</Link>
          <Link href="/about" className="btn-ghost">Meet Priyanka Meena</Link>
        </Reveal>
      </PageHero>

      <section className="container-x mt-8 grid gap-10 lg:grid-cols-12">
        <Reveal className="ring-gradient rounded-[2rem] bg-ink-2 p-8 sm:p-10 lg:col-span-7">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">Why Mitravya exists</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-fog">
            <p>
              Growing businesses and founders often hit the same wall: off-the-shelf templates break as soon as operations get specific, while large agencies hand projects to junior teams and disappear after launch.
            </p>
            <p>
              <strong className="text-white">Mitravya</strong> bridges that gap. We combine production engineering experience across enterprise SaaS, applied cryptography R&amp;D, and industrial telemetry with two clear ways to start: customize one of our proven live platforms (for clinics, marketplaces, restaurants, optical retail, or rentals), or engineer a bespoke product from the ground up.
            </p>
            <p>
              Every engagement follows transparent weekly milestones, clean TypeScript and Next.js / Node.js architecture, and full handover of source code and infrastructure.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-4 text-sm font-medium">
            <Link href="/services" className="inline-flex items-center gap-1.5 text-cyan hover:underline">
              See all {services.length} services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/blogs" className="inline-flex items-center gap-1.5 text-white hover:text-cyan">
              Read Mitravya engineering blogs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
          {stats.map((s) => (
            <div key={s.label} className="ring-gradient flex flex-col justify-between rounded-[1.5rem] bg-ink-2 p-6">
              <p className="text-4xl font-semibold tracking-tight text-white">
                {s.value}
                {s.suffix}
              </p>
              <div className="mt-4">
                <p className="text-sm font-medium text-white">{s.label}</p>
                <p className="mt-1 text-xs text-fog">{s.note}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="container-x mt-28">
        <SectionHeading
          eyebrow="How Mitravya delivers"
          title="Built for speed, clarity,"
          accent="and ownership."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {pillars.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06} className="ring-gradient rounded-[1.75rem] bg-ink-2 p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet/30 to-cyan/10 text-white ring-1 ring-white/10">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-24">
        <Reveal className="rounded-[2rem] border border-white/[0.08] bg-ink-2/60 p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-white">Who Mitravya partners with</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Clinics & multi-speciality healthcare practices",
              "Local service marketplaces & booking platforms",
              "Restaurants & multi-branch hospitality brands",
              "Retail storefronts needing calculators or try-on tools",
              "Real estate & zero-brokerage rental operators",
              "Founders & SaaS teams launching custom MVPs",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${site.url}/about-mitravya#page`,
          name: "About Mitravya",
          url: `${site.url}/about-mitravya`,
          description: metadata.description,
          mainEntity: { "@id": `${site.url}/#organization` },
        }}
      />
      <CTA title="Build your product with Mitravya" />
    </>
  );
}
