import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projects } from "@/lib/projects";
import { solutions } from "@/lib/solutions";
import { getAllPosts, getCategories } from "@/lib/blog";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [posts, cats] = await Promise.all([getAllPosts(), getCategories()]);
  const latestPost = posts.length
    ? new Date(Math.max(...posts.map((post) => new Date(post.updated || post.date).getTime())))
    : now;
  const pages: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/solutions`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/custom-web-development`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/integrations`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/book-demo`, lastModified: now, changeFrequency: "yearly", priority: 0.9 },
    { url: `${site.url}/about-mitravya`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/blogs`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.85 },
    { url: `${site.url}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/articles`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/resources`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site.url}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];
  return [
    ...pages,
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...solutions.map((x) => ({ url: `${site.url}/solutions/${x.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...cats.filter((c) => c.count > 0).map((c) => ({ url: `${site.url}/blog/category/${c.slug}`, lastModified: latestPost, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.updated ?? p.date), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
