import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: `Terms and conditions governing use of the ${site.name} website, live product demos, proposals, and software engineering engagements.`,
  path: "/terms",
});

const sections = [
  {
    h: "1. Website & demo usage",
    p: `${site.name} provides this website, case studies, live product previews, and technical articles for informational and evaluation purposes. You agree not to scrape, abuse, attempt unauthorized access to admin routes, or interfere with form or API availability.`,
  },
  {
    h: "2. Proposals, scope & engagements",
    p: "Booking a free 30-minute demo or submitting an enquiry does not create a binding service contract. Project engagements begin only after both parties approve a written scope of work, milestone schedule, and commercial terms.",
  },
  {
    h: "3. Intellectual property & code ownership",
    p: `All brand assets, copy, and original materials on ${site.url} remain the property of ${site.name}. For client projects, full ownership of custom source code, repositories, and deployment accounts transfers to the client upon completion of agreed payments, as specified in the project agreement.`,
  },
  {
    h: "4. Third-party links & embedded previews",
    p: "Case studies may link to or preview live deployed applications and third-party services. Those platforms are governed by their own availability and terms.",
  },
  {
    h: "5. Limitation of liability & governing law",
    p: `This website is provided "as is" without warranties of any kind. To the extent permitted by law, ${site.name} is not liable for indirect or consequential damages arising from site use. These terms are governed by the laws of India, with jurisdiction in ${site.location.city}, ${site.location.region}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Terms of Use", href: "/terms" }]}
        eyebrow="Legal & Compliance"
        title="Terms of"
        accent="use."
        text={`Last updated: December 2026. Clear rules for using ${site.name}'s website and engaging our studio.`}
      />
      <section className="container-x mt-6 max-w-4xl space-y-6">
        {sections.map((s) => (
          <Reveal key={s.h} className="ring-gradient rounded-[1.75rem] bg-ink-2 p-7 sm:p-9">
            <h2 className="text-xl font-semibold text-white">{s.h}</h2>
            <p className="mt-3 leading-relaxed text-fog">{s.p}</p>
          </Reveal>
        ))}
        <Reveal className="rounded-[1.75rem] border border-white/[0.07] p-7 text-sm text-fog">
          Need clarification?{" "}
          <Link href="/contact" className="text-white underline decoration-violet/60 underline-offset-4">
            Contact us
          </Link>{" "}
          or read our{" "}
          <Link href="/privacy" className="text-cyan hover:underline">
            Privacy Policy
          </Link>
          .
        </Reveal>
      </section>
    </>
  );
}
