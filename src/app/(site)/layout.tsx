import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import JsonLd from "@/components/JsonLd";
import MobileActionBar from "@/components/MobileActionBar";
import CookieBanner from "@/components/CookieBanner";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { getAllPosts } from "@/lib/blog";

const orgId = `${site.url}/#organization`;
const personId = `${site.url}/#founder`;

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": orgId,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: site.email,
      telephone: site.phone,
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressRegion: site.location.region,
        addressCountry: site.location.country,
      },
      areaServed: ["IN", "Worldwide"],
      founder: { "@id": personId },
      sameAs: [site.founder.linkedin, site.founder.github],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.short },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: site.founder.name,
      jobTitle: site.founder.role,
      url: `${site.url}/about`,
      worksFor: { "@id": orgId },
      sameAs: [site.founder.linkedin, site.founder.github, site.founder.portfolio],
      alumniOf: { "@type": "CollegeOrUniversity", name: "Government Engineering College, Ajmer" },
      knowsAbout: ["Next.js", "React", "Node.js", "TypeScript", "MongoDB", "Technical SEO", "Web Security", "Answer Engine Optimization"],
      address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.country },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
      potentialAction: [
        {
          "@type": "ReserveAction",
          name: "Book a free 30-minute demo",
          target: `${site.url}/book-demo`,
        },
        {
          "@type": "CommunicateAction",
          name: "Contact Mitravya",
          target: `${site.url}/contact`,
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: site.url,
      name: `${site.name} — Next.js & Node.js Product Engineering Studio`,
      description: site.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": orgId },
      primaryImageOfPage: `${site.url}/opengraph-image`,
    },
  ],
};

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const latest = (await getAllPosts()).slice(0, 2).map((p) => ({ slug: p.slug, title: p.title, category: p.category, cover: p.cover, coverImage: p.coverImage }));
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <CursorGlow />
      <Header latest={latest} />
      <main id="main" className="relative z-10">{children}</main>
      <CookieBanner />
      <MobileActionBar />
      <Footer />
      <JsonLd data={graph} />
    </>
  );
}
