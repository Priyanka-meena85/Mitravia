import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TiltCard from "@/components/TiltCard";
import TeamList from "@/components/TeamList";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { experience, site, skills, testimonials } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Mitravya – Our Story, Team & Founder Priyanka Meena",
  absoluteTitle: true,
  description:
    "Mitravya is a web development and SaaS studio in Jaipur, India, led by Priyanka Meena, a full-stack engineer with experience at JRS Innovation, DRDO and GAIL.",
  path: "/about",
});

const partners = [
  "Clinics & multi-speciality healthcare practices",
  "Local service marketplaces & booking platforms",
  "Restaurants & multi-branch hospitality brands",
  "Retail storefronts needing calculators or try-on tools",
  "Real estate & zero-brokerage rental operators",
  "Founders & SaaS teams launching custom MVPs",
];

const values = [
  { t: "Ownership", d: "Features owned end-to-end — design, build, launch and monitoring." },
  { t: "You own everything", d: "The code, the database and the hosting accounts are yours. No lock-in." },
  { t: "Speed that ranks", d: "Sub-2.5s loads and technical SEO are requirements, not extras." },
  { t: "Security by default", d: "People only see their own data, and important changes are logged, from day one." },
  { t: "Honest delivery", d: "Clear scope, weekly demos and timelines we actually keep." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        eyebrow="About Mitravya"
        title="A studio built on"
        accent="craft & ownership."
        text="Mitravya — from 'Mitra', a friend — is a product engineering studio that treats every client's product like our own."
      />

      <section className="container-x mt-10 grid gap-5 lg:grid-cols-12">
        <Reveal className="ring-gradient rounded-[2rem] bg-ink-2 p-8 sm:p-10 lg:col-span-7">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">Why Mitravya exists</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-fog">
            <p>
              Growing businesses often hit the same wall: templates break as soon as their work gets specific, while large agencies hand projects to junior teams and disappear after launch.
            </p>
            <p>
              Mitravya bridges that gap. You can start from one of our working demos and adapt it, or have something built from the ground up. Either way you see progress every week, and the code and hosting accounts are handed over to you.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="rounded-[2rem] border border-white/[0.08] p-8 sm:p-10 lg:col-span-5">
          <h2 className="text-2xl font-semibold text-white">Who we work with</h2>
          <ul className="mt-5 space-y-3">
            {partners.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" /> {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="priyanka" className="container-x mt-28 grid scroll-mt-28 items-start gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <TiltCard className="rounded-[2.5rem]" intensity={8}>
            <div className="ring-gradient relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-ink-2">
              <Image src={site.founder.image} alt={`${site.founder.name}, founder of Mitravya`} fill priority sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover object-[50%_20%]" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="glass absolute bottom-6 left-6 right-6 rounded-2xl p-5" style={{ transform: "translateZ(50px)" }}>
                <p className="text-lg font-semibold text-white">{site.founder.name}</p>
                <p className="text-sm text-fog">{site.founder.role}</p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-fog"><MapPin className="h-3.5 w-3.5" /> Jaipur, India · Working worldwide</p>
              </div>
            </div>
          </TiltCard>
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="font-display text-4xl italic text-white sm:text-5xl">Hi, I&apos;m Priyanka.</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-fog">
              <p>
                I&apos;m a full-stack software engineer focused on building scalable, production-grade <strong className="text-white">Next.js and Node.js</strong> systems. I own features end-to-end — from performant REST APIs, MongoDB schemas and JWT/OAuth authentication to responsive, accessible SSR/ISR frontends built for sub-2.5s loads.
              </p>
              <p>
                At <strong className="text-white">JRS Innovation</strong> I ship features across three live enterprise SaaS platforms — and built the content automation pipeline that publishes 50+ pages a day. Before that, I researched applied cryptography at <strong className="text-white">DRDO</strong> and built anomaly-detection systems at <strong className="text-white">GAIL</strong>.
              </p>
              <p>
                I started Mitravya to bring that same production standard to startups and growing businesses: products that are fast, secure, beautiful and found on Google.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/book-demo" className="btn-primary">Work with me <ArrowUpRight className="h-4 w-4" /></Link>
              <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost"><LinkedinIcon className="h-4 w-4" /> LinkedIn</a>
              <a href={site.founder.github} target="_blank" rel="noopener noreferrer" className="btn-ghost"><GithubIcon className="h-4 w-4" /> GitHub</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x mt-36">
        <SectionHeading eyebrow="The team" title="Who builds your" accent="product." />
        <div className="mt-10"><TeamList /></div>
      </section>

      <section className="container-x mt-36">
        <SectionHeading eyebrow="Founder’s experience" title="Where the craft was" accent="forged." />
        <ol className="relative mt-14 space-y-6 border-l border-white/10 pl-8 sm:pl-12">
          {experience.map((e, i) => (
            <li key={e.org} className="relative">
              <Reveal delay={i * 0.06}>
                <span aria-hidden className="absolute -left-[41px] top-8 h-4 w-4 rounded-full border-2 border-ink bg-gradient-to-br from-violet to-cyan shadow-[0_0_20px_rgba(139,92,246,0.8)] sm:-left-[57px]" />
                <div className="ring-gradient rounded-[1.75rem] bg-ink-2 p-7 sm:p-9">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{e.role}</h3>
                      <p className="mt-1 text-violet">{e.org}</p>
                    </div>
                    <p className="shrink-0 font-mono text-xs text-fog">{e.period} · {e.place}</p>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-fog">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" />{pt}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x mt-36 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
        {values.map((v, i) => (
          <Reveal key={v.t} delay={i * 0.06} className="rounded-[1.75rem] border border-white/[0.07] p-7">
            <span className="font-display text-3xl italic text-gold">0{i + 1}</span>
            <h3 className="mt-4 text-lg font-semibold text-white">{v.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fog">{v.d}</p>
          </Reveal>
        ))}
      </section>

      <section className="container-x mt-36 grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Skills" title="The" accent="toolkit." />
          <div className="mt-10 space-y-6">
            {Object.entries(skills).map(([g, items]) => (
              <Reveal key={g}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-fog">{g}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {items.map((x) => <li key={x} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/85">{x}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Kind words" title="What colleagues and mentors" accent="say." />
          <div className="mt-5 space-y-5">
            {testimonials.map((t) => (
              <Reveal key={t.name} className="rounded-[1.75rem] border border-white/[0.07] p-8">
                <blockquote className="font-display text-2xl leading-snug text-white">“{t.quote}”</blockquote>
                <p className="mt-5 text-sm text-fog">— {t.name}, {t.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${site.url}/about#page`,
          url: `${site.url}/about`,
          name: "About Mitravya",
          mainEntity: { "@id": `${site.url}/#organization` },
          about: { "@id": `${site.url}/#founder` },
        }}
      />
      <CTA title="Let's build something together" />
    </>
  );
}
