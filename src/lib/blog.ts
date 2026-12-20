import "server-only";
import { cache } from "react";
import { getStore, type Post, type PostType } from "./db";
import { processHtml, readingTimeOf } from "./content";
import { isPublicPost, publicNow } from "./post-visibility";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  tags: string[];
  category: string;
  categorySlug: string;
  type: PostType;
  project?: string;
  author: string;
  readingTime: number;
  cover: [string, string];
  coverImage?: string;
  coverAlt?: string;
};

export type FullPost = PostMeta & { html: string; headings: { id: string; text: string }[] };

const palettes: [string, string][] = [
  ["#8b5cf6", "#22d3ee"], ["#e879f9", "#8b5cf6"], ["#f59e0b", "#ef4444"], ["#22d3ee", "#6366f1"],
  ["#a3e635", "#14b8a6"], ["#38bdf8", "#6366f1"], ["#fb923c", "#e11d48"], ["#34d399", "#06b6d4"],
];
const paletteFor = (s: string) => palettes[[...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % palettes.length];

export const getCategories = cache(async () => {
  const store = await getStore();
  const [cats, posts] = await Promise.all([store.listCategories(), store.listPosts({ status: "published" })]);
  const now = publicNow();
  const visible = posts.filter((p) => isPublicPost(p, now));
  return cats.map((c) => ({ ...c, count: visible.filter((p) => p.category === c.slug).length }));
});

async function toMeta(p: Post): Promise<PostMeta> {
  const cats = await getCategories();
  return {
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
    updated: p.updated,
    tags: p.keywords,
    category: cats.find((c) => c.slug === p.category)?.name ?? p.category,
    categorySlug: p.category,
    type: p.type,
    project: p.project,
    author: p.author,
    readingTime: p.readingTime ?? readingTimeOf(p.content),
    cover: paletteFor(p.slug),
    coverImage: p.coverImage,
    coverAlt: p.coverAlt,
  };
}

export const getAllPosts = cache(async (opts: { type?: PostType; category?: string } = {}): Promise<PostMeta[]> => {
  const posts = await (await getStore()).listPosts({ status: "published", ...opts });
  const now = publicNow();
  return Promise.all(posts.filter((p) => isPublicPost(p, now)).map(toMeta));
});

export const getPost = cache(async (slug: string): Promise<FullPost | null> => {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const p = await (await getStore()).getPostBySlug(slug);
  // Same rule as the public lists: drafts and not-yet-due scheduled posts are not public.
  if (!p || !isPublicPost(p, publicNow())) return null;
  return { ...(await toMeta(p)), ...processHtml(p.content) };
});
