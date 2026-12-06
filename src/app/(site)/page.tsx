import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote, Sparkles } from "lucide-react";
import HeroCanvas from "@/components/HeroCanvas";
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
import { getAllPosts } from "@/lib/blog";

export default async function Home() {
  const flagships = projects.filter((p) => p.flagship);
  const posts = (await getAllPosts()).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28">
        <div aria-hidden className="absolute inset-0 grid-bg" />
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-7">
            <div className="rise" style={{ animationDelay: "0ms" }}>
              <span className="eyebrow">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
                </span>
                Booking new projects · {new Date().getFullYear()}
              </span>
            </div>
            <div className="rise" style={{ animationDelay: "80ms" }}>
              <h1 className="mt-7 text-[2.9rem] font-semibold leading-[1.0] tracking-[-0.035em] text-white sm:text-7xl xl:text-[5.1rem]">
                We engineer web products that{" "}
                <span className="font-display font-normal italic tracking-normal text-gradient">grow</span> your business.
              </h1>
            </div>
            <div className="rise" style={{ animationDelay: "160ms" }}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-fog sm:text-lg">
                {site.name} is a product engineering studio by <Link href="/about" className="text-white underline decoration-violet/60 underline-offset-4 hover:decoration-white">{site.founder.name}</Link>.
                We build fast, secure Next.js & Node.js platforms — SaaS, portals, marketplaces and SEO engines — that load in under 2.5 seconds and rank on Google.
              </p>
            </div>
            <div className="rise" style={{ animationDelay: "240ms" }}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/book-demo" className="btn-primary !px-7 !py-3.5">
                  Book a free demo <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/work" className="btn-ghost !px-7 !py-3.5">
                  Explore our work <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="rise" style={{ animationDelay: "320ms" }}>
              <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-fog">
                {["Next.js · Node.js · TypeScript", "LCP < 2.5s", "SEO & JSON-LD built in", "Defence-grade security"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-gold" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-0 opacity-50 lg:pointer-events-auto lg:relative lg:col-span-5 lg:-mr-24 lg:h-[680px] lg:opacity-100 lg:[mask-image:linear-gradient(90deg,transparent,#000_18%)]">
            <HeroCanvas />
          </div>
        </div>

        <div aria-hidden className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-fog md:flex">
          Scroll
          <span className="h-10 w-px bg-gradient-to-b from-fog to-transparent" />
        </div>
      </section>

      {/* PEDIGREE MARQUEE */}
      <section aria-label="Experience" className="relative border-y border-white/[0.06] py-7">
        <p className="sr-only">Engineering experience across</p>
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="flex shrink-0 animate-marquee items-center gap-14 pr-14">
            {[...pedigree, ...pedigree].map((p, i) => (
              <li key={i} aria-hidden={i >= pedigree.length} className="flex items-center gap-14 whitespace-nowrap font-display text-2xl italic text-white/45">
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
      </section>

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
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_60%_at_30%_20%,rgba(139,92,246,0.45),transparent),radial-gradient(70%_60%_at_80%_90%,rgba(34,211,238,0.3),transparent)]" />
                <div aria-hidden className="absolute inset-0 grid-bg" />
                <div aria-hidden className="absolute left-1/2 top-1/2 h-[75%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 animate-spin-slow">
                  <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-gold shadow-[0_0_24px_#e9c46a]" />
                </div>
                <div aria-hidden className="absolute left-1/2 top-1/2 h-[52%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15 [animation:spin_26s_linear_infinite_reverse]" />
                <div className="absolute inset-0 grid place-items-center" style={{ transform: "translateZ(60px)" }}>
                  <span className="font-display text-[9rem] italic leading-none text-white drop-shadow-[0_20px_60px_rgba(139,92,246,0.8)]">PM</span>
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
              text="Mitravia is led by Priyanka Meena — a full-stack software engineer who builds production SaaS at JRS Innovation (OxMaint AI, iFactory AI, FleetRabbit), researched applied cryptography at DRDO, and built anomaly-detection systems at GAIL."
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
