import Link from "next/link";
import { ArrowUpRight, Clock } from "@/components/Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { afterLaunch, pricing } from "@/lib/site";

export default function Pricing() {
  return (
    <section id="pricing" className="container-x mt-36 scroll-mt-28">
      <SectionHeading eyebrow="Pricing & timelines" title="Clear pricing," accent="no surprises." />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {pricing.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.08} className="ring-gradient flex h-full flex-col rounded-[1.75rem] bg-ink-2 p-7">
            <h3 className="text-sm font-medium text-fog">{c.name}</h3>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">{c.price}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-gold"><Clock className="h-4 w-4 shrink-0" /> {c.time}</p>
            <p className="mt-4 text-sm leading-relaxed text-fog">{c.text}</p>
          </Reveal>
        ))}
      </div>
      <Link href="/book-demo" className="btn-primary mt-8 inline-flex">Get a fixed quote <ArrowUpRight className="h-4 w-4" /></Link>
    </section>
  );
}

export function AfterLaunch() {
  return (
    <section id="support" className="container-x mt-28 scroll-mt-28">
      <SectionHeading eyebrow="After launch" title="We stay after" accent="go-live." />
      <dl className="mt-10 grid gap-5 md:grid-cols-3">
        {afterLaunch.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08} className="rounded-[1.75rem] border border-white/[0.07] p-7">
            <dt className="text-lg font-semibold text-white">{c.title}</dt>
            <dd className="mt-3 text-sm leading-relaxed text-fog">{c.text}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
