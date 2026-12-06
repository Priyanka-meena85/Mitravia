import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import matter from "gray-matter";
import { marked } from "marked";
import type { Category, Post } from "./types";

export const seedCategories: Omit<Category, "id">[] = [
  { slug: "seo-engineering", name: "SEO Engineering", description: "Technical SEO, programmatic content and Answer Engine Optimization." },
  { slug: "security", name: "Security", description: "Access control, secure workflows and hardening web applications." },
  { slug: "case-study", name: "Case Study", description: "Behind-the-scenes stories of products we've built and shipped." },
  { slug: "performance", name: "Performance", description: "Core Web Vitals, rendering strategies and fast-loading web apps." },
];

const ARTICLES = new Set(["answer-engine-optimization-guide", "nextjs-core-web-vitals-checklist"]);

/** Reads the bundled markdown posts so a fresh database starts with real content. */
export function seedPosts(): Post[] {
  const dir = path.join(process.cwd(), "content", "blog");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      const slug = file.replace(/\.md$/, "");
      const cat = seedCategories.find((c) => c.name === data.category);
      const date = new Date(data.date).toISOString();
      return {
        id: randomUUID(),
        slug,
        title: data.title,
        description: data.description,
        category: cat?.slug ?? "case-study",
        type: ARTICLES.has(slug) ? "article" : "blog",
        author: "Priyanka Meena",
        keywords: data.tags ?? [],
        content: marked.parse(content, { gfm: true, async: false }) as string,
        status: "published",
        project: data.project,
        date,
        updated: date,
      } satisfies Post;
    });
}
