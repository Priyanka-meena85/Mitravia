import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import { faqs } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ — Pricing, Timelines, Process & SEO",
  description:
    "Answers to common questions about working with Mitravya: what we build, the tech stack, SEO and Google rankings, timelines, pricing and how to get started.",
  path: "/faq",
});

const more = [
  { q: "Which countries do you work with?", a: "Mostly the USA, UK, Canada, Australia, UAE and Singapore. We are an engineering team based in Jaipur, India, and work remotely. Calls are scheduled in your time zone, and all collaboration happens over video, chat and a live preview link." },
  { q: "How much does a project cost?", a: "It depends on scope. A marketing website starts from about USD 3,000, while multi-role web apps and SaaS MVPs start from about USD 8,000 and are priced per milestone. After the free demo call you get a fixed, itemised proposal in USD, GBP, CAD, AUD or AED, with no surprises." },
  { q: "Do I own the code?", a: "Yes. You get full ownership of the source code, repository and deployment accounts once the project is paid for." },
  { q: "Can I update my website content myself?", a: "Yes. We can include an admin panel — like the one powering this blog — so you can publish posts, edit pages and upload images without touching code." },
  { q: "Do you offer support after launch?", a: "Yes. Every project includes a post-launch support window, and we offer monthly plans for updates, monitoring, SEO content and new features. The support length and any monthly cost are written into your proposal before you start." },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "FAQ", href: "/faq" }]}
        eyebrow="FAQ's"
        title="Questions,"
        accent="answered."
        text="Everything you might want to know before starting a project. Can't find your answer? Ask us directly."
      />
      <section className="container-x mt-6">
        <Reveal><Faq items={[...faqs, ...more]} /></Reveal>
      </section>
      <CTA title="Still have a question?" />
    </>
  );
}
