import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PostListing from "@/components/PostListing";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { getAllPosts, getCategories } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const revalidate = 900;

export const metadata: Metadata = pageMetadata({
  title: "Blog — Build Stories, Guides & Engineering Notes",
  description:
    "The Mitravya blog: behind-the-scenes build stories, case studies and engineering notes on Next.js, Node.js, security and SEO from real client projects.",
  path: "/blog",
});

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getAllPosts(), getCategories()]);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Blog", href: "/blog" }]}
        eyebrow="Blog"
        title="Notes from the"
        accent="build room."
        text="Build stories, in-depth guides and engineering notes — what we shipped, what we learned, and the decisions behind it."
      />
      <PostListing posts={posts} categories={categories} allLabel="All posts" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${site.name} Blog`,
          url: `${site.url}/blog`,
          publisher: { "@id": `${site.url}/#organization` },
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${site.url}/blog/${p.slug}`, datePublished: p.date })),
        }}
      />
      <CTA />
    </>
  );
}
