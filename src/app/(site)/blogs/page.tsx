import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import PostListing from "@/components/PostListing";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { getAllPosts, getCategories } from "@/lib/blog";
import { site } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute: "Mitravya Blogs & Engineering Guides – Next.js, SEO & Security",
  },
  description:
    "Explore all Mitravya blogs, technical guides, and architecture notes covering Next.js performance, programmatic SEO, Answer Engine Optimization, and web security.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    type: "website",
    url: "/blogs",
    siteName: site.name,
    title: "Mitravya Blogs & Engineering Guides – Next.js, SEO & Security",
    description:
      "Explore all Mitravya blogs, technical guides, and architecture notes on Next.js, programmatic SEO, AEO, and web security.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mitravya Blogs & Engineering Guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mitravya Blogs & Engineering Guides – Next.js, SEO & Security",
    description:
      "Mitravya blogs and technical guides on Next.js performance, SEO engineering, and application security.",
    images: ["/opengraph-image"],
  },
};

export default async function BlogsHubPage() {
  const [posts, categories] = await Promise.all([getAllPosts(), getCategories()]);

  return (
    <>
      <PageHero
        crumbs={[{ name: "Blogs", href: "/blogs" }]}
        eyebrow="Mitravya Publication"
        title="Mitravya engineering notes &"
        accent="growth guides."
        text="Every build story and deep-dive playbook from the Mitravya studio — practical engineering patterns for Next.js performance, technical SEO, AEO, and security."
      >
        <div className="rise mt-8 flex flex-wrap gap-3 text-xs" style={{ animationDelay: "120ms" }}>
          <Link href="/blog" className="btn-ghost !px-4 !py-2">Build stories</Link>
          <Link href="/articles" className="btn-ghost !px-4 !py-2">In-depth guides</Link>
          <Link href="/work" className="btn-ghost !px-4 !py-2">Case studies <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      </PageHero>

      <PostListing posts={posts} categories={categories} allHref="/blogs" allLabel="All Mitravya posts" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Mitravya Blogs & Engineering Guides",
          url: `${site.url}/blogs`,
          publisher: { "@id": `${site.url}/#organization` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${site.url}/blog/${p.slug}`,
              name: p.title,
            })),
          },
        }}
      />
      <CTA title="Want these systems built for you?" />
    </>
  );
}
