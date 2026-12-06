import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PostListing from "@/components/PostListing";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { getAllPosts, getCategories } from "@/lib/blog";
import { site } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Articles — In-Depth Guides on SEO, Performance & Security",
  description:
    "In-depth guides from Mitravya: Answer Engine Optimization, Core Web Vitals for Next.js, technical SEO checklists and secure web architecture.",
  alternates: { canonical: "/articles" },
  openGraph: { url: "/articles" },
};

export default async function ArticlesPage() {
  const [posts, categories] = await Promise.all([getAllPosts({ type: "article" }), getCategories()]);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Articles", href: "/articles" }]}
        eyebrow="Articles"
        title="Guides that go"
        accent="deep."
        text="Long-form, practical guides on ranking, speed and security — checklists you can apply to your own product today."
      />
      <PostListing posts={posts} categories={categories} allHref="/articles" allLabel="All articles" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${site.name} Articles`,
          url: `${site.url}/articles`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/blog/${p.slug}`, name: p.title })),
          },
        }}
      />
      <CTA />
    </>
  );
}
