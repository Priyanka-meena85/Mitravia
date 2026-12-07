import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ExternalLink, Quote, Sparkles } from "@/components/Icons";
import HeroCanvas from "@/components/HeroCanvas";
import { Greeting, HeroChat, Squiggle } from "@/components/HeroHuman";
import { IconTile, IntegrationIcon, ProjectIcon, SolutionIcon } from "@/components/MenuIcons";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";
import ProjectCard from "@/components/ProjectCard";
import PostCard from "@/components/PostCard";
import ServiceIcon from "@/components/ServiceIcon";
import TiltCard from "@/components/TiltCard";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import { faqs, pedigree, site, stats, testimonials } from "@/lib/site";
import { services, process } from "@/lib/services";
import { projects } from "@/lib/projects";
import { solutions } from "@/lib/solutions";
import { integrationGroups } from "@/lib/integrations";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} – Custom Web Development, SaaS & Digital Solutions`,
  },
  description:
    "Mitravya builds custom web development, SaaS platforms, multi-role portals, and technical SEO systems with Next.js & Node.js — direct founder-engineer delivery.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} – Custom Web Development, SaaS & Digital Solutions`,
    description:
      "Mitravya builds custom web development, SaaS platforms, multi-role portals, and technical SEO systems with Next.js & Node.js — direct founder-engineer delivery.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} – Custom Web Development, SaaS & Digital Solutions` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} – Custom Web Development, SaaS & Digital Solutions`,
    description:
      "Mitravya builds custom web development, SaaS platforms, multi-role portals, and technical SEO systems with Next.js & Node.js.",
    images: ["/opengraph-image"],
  },
};

export default async function Home() {
  const flagships = projects.filter((p) => p.flagship);
  const moreLive = projects.filter((p) => !p.flagship);
  const posts = (await getAllPosts()).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[calc(100svh-24px)] items-center overflow-hidden pb-24 pt-24 sm:min-h-[760px] sm:pb-16 sm:pt-28">
        <div aria-hidden className="absolute inset-0 grid-bg" />
        <div aria-hidden className="absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-violet/15 blur-[120px]" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-7">
            <div className="rise"><Greeting /></div>

            <p className="hand rise mt-5 text-2xl text-gold sm:mt-7 sm:text-4xl" style={{ animationDelay: "80ms" }}>
              Namaste — I’m Priyanka, founder of Mitravya
            </p>

            <h1 className="rise mt-3 max-w-[760px] text-[2.35rem] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl xl:text-[4.6rem]" style={{ animationDelay: "160ms" }}>
              Mitravya builds web apps &amp; SaaS around{" "}
              <span className="relative inline-block">
                <span className="font-display font-normal italic tracking-normal text-gradient">how you work.</span>
                <Squiggle className="-bottom-2 h-3" />
              </span>
            </h1>

            <p className="rise mt-6 max-w-xl text-base leading-relaxed text-fog sm:mt-8 sm:text-lg" style={{ animationDelay: "240ms" }}>
              Custom web development, SaaS platforms, and technical SEO — engineered directly with founder Priyanka Meena from discovery call to launch.
            </p>

            <div className="rise mt-7 sm:mt-9" style={{ animationDelay: "360ms" }}>
              <Link href="/book-demo" className="btn-primary !px-7 !py-3.5">
                Start with a free call <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rise mt-10 flex flex-col gap-5 sm:flex-row sm:items-center" style={{ animationDelay: "420ms" }}>
              <div className="flex -space-x-2.5" aria-hidden>
                {projects.slice(0, 5).map((p) => (
                  <span
                    key={p.slug}
                    title={p.name}
                    className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink text-white shadow-sm"
                    style={{ background: `linear-gradient(135deg, ${p.hue[0]}, ${p.hue[1]})` }}
                  >
                    <ProjectIcon name={p.icon} className="h-4 w-4" />
                  </span>
                ))}
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-ink-3 text-xs font-medium text-white">+{projects.length - 5}</span>
              </div>
              <p className="text-sm leading-snug text-fog">
                <strong className="font-semibold text-white">{projects.length} products live</strong> in production
                <br />
                <span className="inline-flex flex-wrap gap-x-4">
                  <span className="inline-flex items-center gap-1"><Check className="h-3.5 w-3.5 text-violet" /> Free 30-min call</span>
                  <span className="inline-flex items-center gap-1"><Check className="h-3.5 w-3.5 text-cyan" /> You own the code</span>
                </span>
              </p>
            </div>
          </div>

          {/* Right: floating orb, chat card and a sticky note */}
          <div className="relative lg:col-span-5 lg:h-[640px]">
            <div className="pointer-events-none absolute inset-0 hidden opacity-50 [mask-image:radial-gradient(closest-side,#000_62%,transparent)] lg:pointer-events-auto lg:-left-24 lg:-top-24 lg:bottom-auto lg:right-auto lg:block lg:h-[480px] lg:w-[480px] lg:opacity-100">
              <HeroCanvas />
            </div>
            <div className="relative z-10 flex justify-center lg:absolute lg:bottom-0 lg:right-0 lg:justify-end">
              <div className="rise w-full max-w-[360px] lg:[transform:perspective(1200px)_rotateY(-7deg)_rotateX(2deg)]" style={{ animationDelay: "300ms" }}>
                <HeroChat />
              </div>
            </div>
            <div
              aria-hidden
              className="hand absolute right-0 top-2 hidden w-44 rounded-sm p-4 text-[1.65rem] leading-[1.05] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] lg:block"
              style={{ background: "#d9bc7c", color: "#05050a", animation: "sway 6s ease-in-out infinite" }}
            >
              no jargon,
              <br />
              just honest
              <br />
              engineering
              <span className="mt-1 block text-right text-xl opacity-70">— P.</span>
            </div>
          </div>
        </div>
      </section>

{/* PEDIGREE MARQUEE */}
      <section aria-label="Experience" className="relative border-y border-white/[0.06] py-7">
        <p className="sr-only">Engineering experience across</p>
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="flex shrink-0 animate-marquee items-center gap-14 pr-14">
            {[...pedigree, ...pedigree].map((p, i) => (
              <li key={i} aria-hidden={i >= pedigree.length} className="flex items-center gap-14 whitespace-nowrap font-display text-2xl italic text-white/60">
                {p}
                <span className="h-1.5 w-1.5 rounded-full bg-violet/60" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* STATS */}
      <section className="container-x mt-28">
        <div className="grid gap-px overflow-hidden rounded-[2rem] border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="bg-ink p-8 sm:p-10">
              <p className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-4 font-medium text-white/90">{s.label}</p>
              <p className="mt-1 text-sm text-fog">{s.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STARTING POINTS */}
      <section className="container-x mt-28">
        <SectionHeading
          eyebrow="Your starting point"
          title="You do not need a blank"
          accent="page."
          text="Choose the faster route that fits your idea. We can customize a proven product or design a completely custom system around your workflow."
          align="center"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Link href="/work" className="ring-gradient group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-[2rem] bg-ink-2 p-8 transition-colors hover:bg-ink-3 sm:p-10">
              <div aria-hidden className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan/15 blur-[80px]" />
              <span className="relative font-mono text-xs uppercase tracking-[0.18em] text-cyan">Fastest route</span>
              <h3 className="relative mt-5 max-w-md text-3xl font-semibold tracking-tight text-white">Customize an existing project</h3>
              <p className="relative mt-4 max-w-xl text-sm leading-relaxed text-fog">
                Start with a live clinic, marketplace, restaurant, retail or SaaS foundation, then adapt the design, workflows, integrations and features for your business.
              </p>
              <ul className="relative mt-6 grid gap-2 text-sm text-white/85 sm:grid-cols-2">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-violet" /> Proven user journeys</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-cyan" /> Faster delivery</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-violet" /> Live demo available</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" /> Tailored branding</li>
              </ul>
              <span className="relative mt-auto inline-flex items-center gap-2 pt-8 font-medium text-white">
                Explore live projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <Link href="/custom-web-development" className="ring-gradient group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-[2rem] bg-ink-2 p-8 transition-colors hover:bg-ink-3 sm:p-10">
              <div aria-hidden className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet/20 blur-[80px]" />
              <span className="relative font-mono text-xs uppercase tracking-[0.18em] text-violet">Made only for you</span>
              <h3 className="relative mt-5 max-w-md text-3xl font-semibold tracking-tight text-white">Build something entirely new</h3>
              <p className="relative mt-4 max-w-xl text-sm leading-relaxed text-fog">
                Have a unique idea or need to improve an existing website? We design and develop a custom solution around your users, operations, integrations and growth goals.
              </p>
              <ul className="relative mt-6 grid gap-2 text-sm text-white/85 sm:grid-cols-2">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-violet" /> Discovery &amp; scoping</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-cyan" /> Custom architecture</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-violet" /> Any API or integration</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" /> Full source ownership</li>
              </ul>
              <span className="relative mt-auto inline-flex items-center gap-2 pt-8 font-medium text-white">
                Share your idea <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="container-x mt-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Solutions"
            title="Built for your"
            accent="industry."
            text="Each of these runs in production today. Pick the closest match and we’ll tailor it — or build something entirely new."
          />
          <Reveal>
            <Link href="/solutions" className="btn-ghost shrink-0">All solutions <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.06}>
              <Link href={`/solutions/${s.slug}`} className="ring-gradient group flex h-full flex-col rounded-[1.5rem] bg-ink-2 p-6 transition-colors hover:bg-ink-3">
                <IconTile size="h-11 w-11"><SolutionIcon name={s.icon} className="h-5 w-5" /></IconTile>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog">{s.short}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-white/80">
                  Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-5">
          <Link href="/custom-web-development" className="ring-gradient group relative flex flex-col gap-6 overflow-hidden rounded-[2rem] bg-ink-2 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div aria-hidden className="absolute -left-10 -top-16 h-52 w-52 rounded-full bg-violet/25 blur-[90px]" />
            <div aria-hidden className="absolute -bottom-16 right-10 h-52 w-52 rounded-full bg-cyan/15 blur-[90px]" />
            <div className="relative">
              <p className="hand text-3xl text-gold">Don’t see your industry?</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                We build <span className="font-display font-normal italic text-gradient">custom</span> web products from scratch.
              </p>
              <p className="mt-2 max-w-xl text-sm text-fog">Schools, gyms, logistics, NGOs, internal tools, brand-new ideas — if it runs in a browser, we can build it.</p>
            </div>
            <span className="btn-primary relative shrink-0"><Sparkles className="h-4 w-4" /> Share your idea</span>
          </Link>
        </Reveal>
      </section>

      
{/* SERVICES */}
      <section className="container-x mt-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What we do"
            title="Everything your product needs,"
            accent="engineered."
            text="One team from idea to launch: product architecture, beautiful interfaces, robust APIs, and the technical SEO that brings customers in."
          />
          <Reveal>
            <Link href="/services" className="btn-ghost shrink-0">All services <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.08}>
              <TiltCard className="rounded-[1.75rem]" intensity={6}>
                <Link href={`/services#${s.id}`} className="ring-gradient flex h-full flex-col rounded-[1.75rem] bg-ink-2 p-8 transition-colors hover:bg-ink-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet/30 to-cyan/10 text-white ring-1 ring-white/10" style={{ transform: "translateZ(40px)" }}>
                    <ServiceIcon name={s.icon} />
                  </span>
                  <h3 className="mt-7 text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fog">{s.short}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-white/80">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WORK */}
      <section className="container-x mt-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Live products, real"
            accent="outcomes."
            text="Healthcare portals, marketplaces, AEO engines and automation pipelines — each one deployed, in production and open to demo."
          />
          <Reveal>
            <Link href="/work" className="btn-ghost shrink-0">View all {projects.length} projects <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {flagships.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1} className={i % 2 === 1 ? "md:mt-16" : ""}>
              <ProjectCard p={p} index={i} large />
            </Reveal>
          ))}
        </div>

        {moreLive.length > 0 && (
          <div className="mt-14">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fog">
                More live platforms you can customize today
              </p>
              <Link href="/book-demo" className="inline-flex items-center gap-1 text-xs font-medium text-cyan hover:underline">
                Book a live walkthrough <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {moreLive.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.06}>
                  <article className="ring-gradient group flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-ink-2 transition-colors hover:bg-ink-3">
                    <Link href={`/work/${p.slug}`} className="relative block h-44 overflow-hidden bg-[#0a0a14]">
                      {p.screenshot ? (
                        <Image
                          src={p.screenshot}
                          alt={`${p.name} live web application screenshot`}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      ) : null}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink-2 to-transparent" />
                      <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">
                        <ProjectIcon name={p.icon} className="h-3 w-3 text-cyan" />
                        {p.category}
                      </span>
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-semibold text-white">
                        <Link href={`/work/${p.slug}`} className="hover:text-cyan transition-colors">{p.name}</Link>
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-fog">{p.outcome}</p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-xs">
                        <Link href={`/work/${p.slug}`} className="font-medium text-white hover:text-cyan">
                          Case study →
                        </Link>
                        {p.live && (
                          <a
                            href={p.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-fog hover:text-white"
                          >
                            Live app <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* INTEGRATIONS */}
      <section className="container-x mt-36">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Integrations"
            title="Plugs into the tools you"
            accent="already use."
            text="WhatsApp, AI, payments, sign-in, databases, search tools and your existing software — wired in properly. Don’t see it here? We can connect almost any API or build a custom bridge."
          />
          <Reveal>
            <Link href="/integrations" className="btn-ghost shrink-0">All integrations <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {integrationGroups.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.05}>
              <Link href={`/integrations#${g.id}`} className="group flex h-full items-start gap-4 rounded-[1.5rem] border border-white/[0.07] p-5 transition hover:border-white/25 hover:bg-white/[0.02]">
                <IconTile><IntegrationIcon name={g.icon} /></IconTile>
                <span>
                  <span className="block font-medium text-white">{g.name}</span>
                  <span className="text-sm text-fog">{g.short}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      
{/* PROCESS */}
      <section className="container-x mt-36">
        <SectionHeading eyebrow="How we work" title="A clear path from idea to" accent="launch." align="center" />
        <div className="relative mt-16 grid gap-6 md:grid-cols-4">
          <div aria-hidden className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.1} className="relative">
              <div className="relative z-10 grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-ink font-display text-3xl italic text-gold shadow-[0_0_40px_-10px_rgba(139,108,240,0.6)]">
                {p.step}
              </div>
              <h3 className="mt-7 text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT MITRAVYA */}
      <section aria-labelledby="about-mitravya-heading" className="container-x mt-36">
        <div className="ring-gradient relative overflow-hidden rounded-[2.25rem] bg-ink-2 p-8 sm:p-12">
          <div aria-hidden className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet/15 blur-[90px]" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet to-cyan" />
                About Mitravya
              </span>
              <h2 id="about-mitravya-heading" className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Engineering built like a <span className="font-display font-normal italic text-gradient">trusted friend.</span>
              </h2>
              <p className="mt-5 max-w-2xl leading-relaxed text-fog">
                <strong className="font-semibold text-white">Mitravya</strong> (rooted in <em>Mitra</em>, meaning friend) is a Jaipur-based web development and SaaS engineering studio led by Priyanka Meena. Whether you adapt one of our production platforms or build a custom web system from scratch, you work directly with the engineer writing your code.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/about-mitravya" className="btn-primary">About Mitravya <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/services" className="btn-ghost">Explore services</Link>
                <Link href="/blogs" className="btn-ghost">Read Mitravya blogs</Link>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              {[
                { label: "Custom Web & SaaS", text: "Next.js, React, Node.js, and MongoDB/PostgreSQL platforms built end-to-end." },
                { label: "Direct Ownership", text: "Full source code, repository, and deployment ownership from day one." },
                { label: "Search & Speed Ready", text: "Semantic HTML, JSON-LD schema, XML sitemaps, and sub-2.5s Core Web Vitals." },
                { label: "Security First", text: "Role-based access, CSRF/IDOR hardening, and audited API architecture." },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                  <h3 className="text-sm font-semibold text-white">{item.label}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-fog">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="container-x mt-36">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <TiltCard className="rounded-[2.5rem]" intensity={8}>
              <div className="ring-gradient relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-ink-2 sm:aspect-square">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_60%_at_30%_20%,rgba(139,108,240,0.45),transparent),radial-gradient(70%_60%_at_80%_90%,rgba(124,196,214,0.3),transparent)]" />
                <div aria-hidden className="absolute inset-0 grid-bg" />
                <div aria-hidden className="absolute left-1/2 top-1/2 h-[75%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 animate-spin-slow">
                  <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-gold shadow-[0_0_24px_#d9bc7c]" />
                </div>
                <div aria-hidden className="absolute left-1/2 top-1/2 h-[52%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15 [animation:spin_26s_linear_infinite_reverse]" />
                <div className="absolute inset-0 grid place-items-center" style={{ transform: "translateZ(60px)" }}>
                  <span className="font-display text-[9rem] italic leading-none text-white drop-shadow-[0_20px_60px_rgba(139,108,240,0.8)]">PM</span>
                </div>
                <div className="glass absolute bottom-6 left-6 right-6 rounded-2xl p-5" style={{ transform: "translateZ(50px)" }}>
                  <p className="font-semibold text-white">{site.founder.name}</p>
                  <p className="text-sm text-fog">{site.founder.role}</p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Meet the founder"
              title="Built by an engineer who"
              accent="ships."
              text="Mitravya is led by Priyanka Meena — a full-stack software engineer who builds production SaaS at JRS Innovation (OxMaint AI, iFactory AI, FleetRabbit), researched applied cryptography at DRDO, and built anomaly-detection systems at GAIL."
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl leading-relaxed text-fog">
                You work directly with the person writing your code. That means no lost-in-translation hand-offs, honest timelines, and engineering decisions made with your business goals in mind.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary">About Priyanka <ArrowUpRight className="h-4 w-4" /></Link>
                <a href={site.founder.portfolio} target="_blank" rel="noopener" className="btn-ghost">Personal portfolio</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-x mt-36">
        <SectionHeading eyebrow="Recommendations" title="Trusted by teams who" accent="build." align="center" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="ring-gradient flex h-full flex-col rounded-[1.75rem] bg-ink-2 p-8">
                <Quote className="h-8 w-8 text-violet" />
                <blockquote className="mt-6 font-display text-2xl leading-snug text-white">“{t.quote}”</blockquote>
                <figcaption className="mt-auto pt-8">
                  <p className="font-medium text-white">{t.name}</p>
                  <p className="text-sm text-fog">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INSIGHTS */}
      {posts.length > 0 && (
        <section className="container-x mt-36">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Insights"
              title="Notes from the"
              accent="build room."
              text="Practical articles on SEO engineering, performance and security — drawn from real projects."
            />
            <Reveal>
              <Link href="/blog" className="btn-ghost shrink-0">All articles <ArrowRight className="h-4 w-4" /></Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="container-x mt-36 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title="Questions," accent="answered." text="Can't find what you're looking for? Send us a message." />
        </div>
        <Reveal className="lg:col-span-8">
          <Faq items={faqs} />
        </Reveal>
      </section>

      <CTA />
    </>
  );
}
