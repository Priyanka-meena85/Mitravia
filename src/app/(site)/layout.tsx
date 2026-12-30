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
      "@type": ["Organization", "ProfessionalService"],
      "@id": orgId,
      name: site.name,
      legalName: site.legalName,
      alternateName: "Mitravia",
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/apple-icon`,
        width: 180,
        height: 180,
      },
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: site.email,
      priceRange: "₹₹",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: site.email,
        url: `${site.url}/contact`,
        availableLanguage: ["English", "Hindi"],
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressRegion: site.location.region,
        addressCountry: site.location.country,
      },
      areaServed: ["IN", "Worldwide"],
      founder: { "@id": personId },
      sameAs: [site.founder.linkedin, site.founder.github, site.instagram],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Mitravya Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          url: `${site.url}/services#${s.id}`,
          itemOffered: { "@type": "Service", name: s.title, description: s.short, url: `${site.url}/services#${s.id}` },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: site.founder.name,
      jobTitle: site.founder.role,
      image: `${site.url}${site.founder.image}`,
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
      alternateName: "Mitravia",
      description: site.description,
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

/** Public pages (including the "latest posts" in the header) are regenerated at least this often, so a scheduled post appears within about 15 minutes of its publish time. Must be a literal for Next.js. */
export const revalidate = 900;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const latest = (await getAllPosts()).slice(0, 2).map((p) => ({ slug: p.slug, title: p.title, category: p.category, cover: p.cover, coverImage: p.coverImage }));
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <CursorGlow />
      <a href="#main" className="skip-link">Skip to main content</a>
      <Header latest={latest} />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">{children}</main>
      <CookieBanner />
      <MobileActionBar />
      <div className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:pb-0"><Footer /></div>
      <JsonLd data={graph} />
    </>
  );
}
