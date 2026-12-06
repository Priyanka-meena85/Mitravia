import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import PostListing from "@/components/PostListing";
import CTA from "@/components/CTA";
import { getAllPosts, getCategories } from "@/lib/blog";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getCategories()).filter((c) => c.count > 0).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = (await getCategories()).find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — Articles & Insights`,
    description: cat.description || `Articles and blogs about ${cat.name} from Mitravya.`,
    robots: { index: true, follow: true },
    alternates: { canonical: `/blog/category/${cat.slug}` },
    openGraph: {
      type: "website",
      url: `/blog/category/${cat.slug}`,
      title: `${cat.name} — Articles & Insights`,
      description: cat.description || `Articles and blogs about ${cat.name} from Mitravya.`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${cat.name} insights by Mitravya` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cat.name} — Articles & Insights`,
      description: cat.description || `Articles and blogs about ${cat.name} from Mitravya.`,
      images: ["/opengraph-image"],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const categories = await getCategories();
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const posts = await getAllPosts({ category: slug });
  return (
    <>
      <PageHero
        crumbs={[{ name: "Blogs", href: "/blog" }, { name: cat.name, href: `/blog/category/${cat.slug}` }]}
        eyebrow={`Topic · ${posts.length} post${posts.length === 1 ? "" : "s"}`}
        title={cat.name}
        text={cat.description}
      />
      <PostListing posts={posts} categories={categories} activeCategory={slug} />
      <CTA />
    </>
  );
}
