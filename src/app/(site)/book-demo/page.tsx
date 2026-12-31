import type { Metadata } from "next";
import { CalendarCheck, ExternalLink, FileText, Mail, Video } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Book a Free Demo — 30-Minute Discovery Call",
  description:
    "Book a free 30-minute demo with Mitravya. See working demos and client products, discuss your web app, SaaS or SEO goals, and get a scoped proposal within 48 hours.",
  path: "/book-demo",
});

const steps = [
  { Icon: CalendarCheck, t: "Pick a slot", d: "Choose a date and time that works for you." },
  { Icon: Video, t: "30-minute call", d: "Live demo of relevant products and a look at your goals." },
  { Icon: FileText, t: "Proposal in 48h", d: "Scope, timeline and fixed pricing — no obligation." },
];

export default function BookDemoPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Book a demo", href: "/book-demo" }]}
        eyebrow="Free · 30 minutes · No obligation"
        title="Book your"
        accent="demo."
        text="See working demos like AroClin, KaamMitra and ForgeFlow, talk through your idea, and leave with a clear plan."
      />
      <section className="container-x mt-6 grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-4">
          {steps.map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.08} className="ring-gradient flex gap-5 rounded-[1.75rem] bg-ink-2 p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet/30 to-cyan/10 ring-1 ring-white/10"><Icon className="h-5 w-5 text-white" /></span>
              <div>
                <h2 className="font-semibold text-white">{t}</h2>
                <p className="mt-1 text-sm text-fog">{d}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.25} className="rounded-[1.75rem] border border-white/[0.07] p-6">
            <p className="flex items-center gap-2 text-sm text-fog"><Mail className="h-4 w-4" /> Prefer to write directly?</p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a href={site.gmailHref} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">
                Compose in Gmail <ExternalLink className="h-4 w-4" />
              </a>
              <a href={site.emailHref} className="btn-ghost w-full">
                <Mail className="h-4 w-4" /> {site.email}
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <ContactForm mode="demo" />
        </Reveal>
      </section>
    </>
  );
}
