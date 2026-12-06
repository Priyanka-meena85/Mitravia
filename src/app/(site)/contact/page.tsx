import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Start Your Project",
  description:
    "Contact Mitravya to start a web app, SaaS, technical SEO or performance project. Email, phone, WhatsApp or send a message — we reply within one business day.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  const channels = [
    { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { Icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    { Icon: WhatsappIcon, label: "WhatsApp", value: "Chat instantly", href: site.whatsapp },
    { Icon: LinkedinIcon, label: "LinkedIn", value: "Priyanka Meena", href: site.founder.linkedin },
    { Icon: GithubIcon, label: "GitHub", value: "Priyanka-meena85", href: site.founder.github },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact" }]}
        eyebrow="Contact"
        title="Let's start a"
        accent="conversation."
        text="Tell us what you're building. We'll reply within one business day with next steps."
      />
      <section className="container-x mt-6 grid gap-10 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-4">
          {channels.map(({ Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 0.05}>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                className="ring-gradient group flex items-center gap-4 rounded-[1.5rem] bg-ink-2 p-5 transition-colors hover:bg-ink-3"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-white ring-1 ring-white/10 transition group-hover:bg-violet/30"><Icon className="h-5 w-5" /></span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-[0.18em] text-fog">{label}</span>
                  <span className="block truncate text-white">{value}</span>
                </span>
              </a>
            </Reveal>
          ))}
          <Reveal delay={0.3} className="flex items-center gap-3 px-2 pt-3 text-sm text-fog">
            <MapPin className="h-4 w-4" /> Based in Jaipur, India · Serving clients worldwide
          </Reveal>
        </div>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <ContactForm mode="contact" />
        </Reveal>
      </section>
    </>
  );
}
