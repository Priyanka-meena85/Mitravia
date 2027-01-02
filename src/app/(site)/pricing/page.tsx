import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import Pricing, { AfterLaunch } from "@/components/Pricing";
import SectionHeading from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

const title = "Website Rebuild & Web App Pricing (USD) | Mitravya";
const description =
  "Transparent starting prices for secure website rebuilds and custom web apps: marketing sites from USD 3,000, web apps and SaaS MVPs from USD 8,000, fixed-price proposals in USD, GBP, CAD, AUD or AED.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { type: "website", url: "/pricing", siteName: site.name, title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mitravya pricing" }] },
};

const faqs = [
  { q: "Are these fixed prices?", a: "They are starting points. After a free 30-minute call you receive an itemised, fixed-price proposal. The price only changes if you change the scope, and any change is agreed in writing first." },
  { q: "What currency do you quote in?", a: "USD by default. We can quote in GBP, CAD, AUD or AED if you prefer; the proposal states the currency and payment method." },
  { q: "What drives the price up or down?", a: "Number of pages or screens, custom features such as portals or checkout, integrations (payments, CRM, booking), content migration and how much SEO preservation a redesign needs." },
  { q: "How do payments work?", a: "Larger projects are paid per milestone, so you pay as each part is delivered. The schedule is written into the proposal before work starts." },
  { q: "Do I own the code?", a: "Yes. You get the source code, repository and deployment accounts once the project is paid for." },
  { q: "What is not included in the starting price?", a: "Third-party licences, stock photography, paid plugins or services, and ongoing hosting. Anything like this is listed in the proposal." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Pricing", href: "/pricing" }]}
        eyebrow="Pricing"
        title="Clear prices for secure"
        accent="rebuilds."
        text="Starting prices in USD, a fixed proposal after a free call, and milestone payments for larger builds. Security checks and SEO-safe migration are part of the work, not add-ons."
      >
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
          <Link href="/book-demo" className="btn-primary">Get a fixed quote <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="/how-we-work" className="btn-ghost">How we work</Link>
        </div>
      </PageHero>
      <Pricing />
      <AfterLaunch />
      <section className="container-x mt-28 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionHeading eyebrow="FAQ" title="Pricing" accent="questions." /></div>
        <div className="lg:col-span-8"><Faq items={faqs} /></div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <CTA title="Get a fixed-price proposal" />
    </>
  );
}
