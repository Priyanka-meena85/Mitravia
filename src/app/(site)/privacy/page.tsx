import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, and protects information you share when browsing our website, booking a demo, or contacting us.`,
  path: "/privacy",
});

const sections = [
  {
    h: "1. Information we collect",
    p: "When you fill out our contact or demo booking form, we collect only the details you submit — such as your name, work email, company name, optional phone number, project preferences, and message. We also store a minimal local preference for your chosen color theme (dark or light) and cookie consent status.",
  },
  {
    h: "2. How we use your information",
    p: "We use your enquiry details strictly to respond to your message, schedule and conduct a discovery call, prepare a project proposal, and communicate with you about services you requested. We never sell, rent, or trade your personal information with third parties.",
  },
  {
    h: "3. Cookies & local storage",
    p: "Essential cookies and browser storage are used for theme preference, cookie consent state, and secure administrator authentication on /admin routes. Optional analytics or non-essential cookies are only enabled if you choose 'Accept all' in our cookie banner.",
  },
  {
    h: "4. Security & data retention",
    p: "All traffic is served over HTTPS with strict transport security headers. Enquiry submissions are protected with rate limiting, honeypot checks, and server-verified anti-spam challenges. We keep enquiry records only as long as needed to support your project or as required by applicable law.",
  },
  {
    h: "5. Your rights & contact",
    p: `You may request access to, correction of, or deletion of your personal information at any time under applicable Indian data protection laws (including the Digital Personal Data Protection Act) and international standards. Write to ${site.email} to exercise these rights.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Privacy Policy", href: "/privacy" }]}
        eyebrow="Legal & Trust"
        title="Privacy"
        accent="policy."
        text={`Last updated: December 2026. Transparent practices for how ${site.name} handles your data.`}
      />
      <section className="container-x mt-6 max-w-4xl space-y-6">
        {sections.map((s) => (
          <Reveal key={s.h} className="ring-gradient rounded-[1.75rem] bg-ink-2 p-7 sm:p-9">
            <h2 className="text-xl font-semibold text-white">{s.h}</h2>
            <p className="mt-3 leading-relaxed text-fog">{s.p}</p>
          </Reveal>
        ))}
        <Reveal className="rounded-[1.75rem] border border-white/[0.07] p-7 text-sm text-fog">
          Questions about privacy? Email{" "}
          <a href={`mailto:${site.email}`} className="text-white underline decoration-violet/60 underline-offset-4">
            {site.email}
          </a>{" "}
          or review our{" "}
          <Link href="/terms" className="text-cyan hover:underline">
            Terms of Use
          </Link>
          .
        </Reveal>
      </section>
    </>
  );
}
