import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MessageCircle, Quote } from "@/components/Icons";
import HeroCanvas from "@/components/HeroCanvas";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Greeting, HeroChat, Squiggle } from "@/components/HeroHuman";
import { IconTile, SolutionIcon } from "@/components/MenuIcons";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";
import TiltCard from "@/components/TiltCard";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import Pricing from "@/components/Pricing";
import TeamList from "@/components/TeamList";
import ClientStories from "@/components/ClientStories";
import { contactLinks, faqs, pedigree, site, stats, testimonials } from "@/lib/site";
import { process } from "@/lib/services";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} – Custom Web Development, SaaS & Digital Solutions`,
  },
  description:
    "Mitravya builds custom web development, SaaS platforms, multi-role portals, and technical SEO systems with Next.js & Node.js — a founder-led team of backend, security and growth specialists.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} – Custom Web Development, SaaS & Digital Solutions`,
    description:
      "Mitravya builds custom web development, SaaS platforms, multi-role portals, and technical SEO systems with Next.js & Node.js — a founder-led team of backend, security and growth specialists.",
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

export default function Home() {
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
              Namaste — we’re Mitravya, a team led by Priyanka
            </p>

            <h1 className="mt-3 max-w-[760px] text-[2.35rem] font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl xl:text-[4.6rem]">
              Mitravya builds web apps &amp; SaaS around{" "}
              <span className="relative inline-block">
                <span className="font-display font-normal italic tracking-normal text-gradient">how you work.</span>
                <Squiggle className="-bottom-2 h-3" />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-fog sm:mt-8 sm:text-lg">
              Custom web development, SaaS platforms, and technical SEO — built by a dedicated team of engineers, led by founder Priyanka Meena, from discovery call to launch.
            </p>

            <div className="rise mt-7 flex flex-wrap gap-3 sm:mt-9" style={{ animationDelay: "360ms" }}>
              <Link href="/book-demo" className="btn-primary !px-7 !py-3.5">
                Start with a free call <ArrowUpRight className="h-4 w-4" />
              </Link>
              {contactLinks.whatsappHref && (
                <a href={contactLinks.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-7 !py-3.5">
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                </a>
              )}
            </div>

            <div className="rise mt-10 flex flex-col gap-5 sm:flex-row sm:items-center" style={{ animationDelay: "420ms" }}>
              <p className="text-sm leading-snug text-fog">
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
                <ErrorBoundary label="The chat preview"><HeroChat /></ErrorBoundary>
              </div>
            </div>
            <div
              aria-hidden
              className="hand absolute right-0 top-2 hidden w-44 rounded-sm p-4 text-[1.65rem] leading-[1.05] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] lg:block"
              style={{ background: "#e9c46a", color: "#05050a", animation: "sway 6s ease-in-out infinite" }}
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

      {/* CLIENT STORIES */}
      <ClientStories />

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
          text="Choose the faster route that fits your idea. We can customize a working demo or design a completely custom system around your workflow."
          align="center"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Link href="/work" className="ring-gradient group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-[2rem] bg-ink-2 p-8 transition-colors hover:bg-ink-3 sm:p-10">
              <div aria-hidden className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan/15 blur-[80px]" />
              <span className="relative font-mono text-xs uppercase tracking-[0.18em] text-cyan">Fastest route</span>
              <h3 className="relative mt-5 max-w-md text-3xl font-semibold tracking-tight text-white">Customize an existing project</h3>
              <p className="relative mt-4 max-w-xl text-sm leading-relaxed text-fog">
                Start with a working clinic, marketplace, restaurant, retail or SaaS foundation, then adapt the design, workflows, integrations and features for your business.
              </p>
              <ul className="relative mt-6 grid gap-2 text-sm text-white/85 sm:grid-cols-2">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-violet" /> Ready-made user journeys</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-cyan" /> Faster delivery</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-violet" /> Live demo available</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-gold" /> Tailored branding</li>
              </ul>
              <span className="relative mt-auto inline-flex items-center gap-2 pt-8 font-medium text-white">
                Explore projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
            text="Working demos and client products you can explore. Pick the closest match and we’ll tailor it — or build something entirely new."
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
      </section>

      <Pricing />

      {/* PROCESS */}
      <section className="container-x mt-36">
        <SectionHeading eyebrow="How we work" title="A clear path from idea to" accent="launch." align="center" />
        <div className="relative mt-16 grid gap-6 md:grid-cols-4">
          <div aria-hidden className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.1} className="relative">
              <div className="relative z-10 grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-ink font-display text-3xl italic text-gold shadow-[0_0_40px_-10px_rgba(139,92,246,0.6)]">
                {p.step}
              </div>
              <h3 className="mt-7 text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FOUNDER */}
      <section className="container-x mt-36">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <TiltCard className="rounded-[2.5rem]" intensity={8}>
              <div className="ring-gradient relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-ink-2 sm:aspect-square">
                <Image src={site.founder.image} alt={`${site.founder.name}, founder of Mitravya`} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover object-[50%_20%]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="glass absolute bottom-6 left-6 right-6 rounded-2xl p-5" style={{ transform: "translateZ(50px)" }}>
                  <p className="font-semibold text-white">{site.founder.name}</p>
                  <p className="text-sm text-fog">{site.founder.role}</p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Meet the team"
              title="A small team that"
              accent="ships."
              text="Mitravya is a team led by founder Priyanka Meena — a full-stack software engineer who builds features for enterprise SaaS platforms at JRS Innovation, researched applied cryptography at DRDO, and built anomaly-detection systems at GAIL."
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl leading-relaxed text-fog">
                You talk directly to the founder, and a dedicated team builds, secures and promotes your product. No lost-in-translation hand-offs, honest timelines, and engineering decisions made with your business goals in mind.
              </p>
              <div className="mt-7"><TeamList /></div>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary">About us <ArrowUpRight className="h-4 w-4" /></Link>
                <a href={site.founder.portfolio} target="_blank" rel="noopener" className="btn-ghost">Personal portfolio</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-x mt-36">
        <SectionHeading eyebrow="Colleague & mentor feedback" title="What colleagues and mentors" accent="say." align="center" />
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

      {/* FAQ */}
      <section className="container-x mt-36 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title="Questions," accent="answered." text="Can't find what you're looking for? Send us a message." />
        </div>
        <Reveal className="lg:col-span-8">
          <Faq items={faqs} />
        </Reveal>
      </section>

      {/* SHORT ENQUIRY FORM */}
      <section id="enquire" className="container-x mt-36 grid scroll-mt-28 items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Start here" title="Tell us what you" accent="need." text="Three quick fields. We reply within one business day." />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book-demo" className="btn-ghost">Book a free call <ArrowUpRight className="h-4 w-4" /></Link>
            {contactLinks.whatsappHref && (
              <a href={contactLinks.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-ghost"><MessageCircle className="h-4 w-4" /> WhatsApp us</a>
            )}
          </div>
        </div>
        <Reveal className="lg:col-span-7"><ContactForm mode="quick" /></Reveal>
      </section>
    </>
  );
}
