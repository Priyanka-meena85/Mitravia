import { marked } from "marked";

export type FormState = {
  title: string;
  slug: string;
  description: string;
  category: string;
  type: "blog" | "article";
  coverImage: string;
  coverAlt: string;
  author: string;
  readingTime: string;
  keywords: string[];
  content: string;
  status: "published" | "draft";
  project: string;
  date: string;
};

export const emptyForm = (): FormState => ({
  title: "",
  slug: "",
  description: "",
  category: "",
  type: "blog",
  coverImage: "",
  coverAlt: "",
  author: "Priyanka Meena",
  readingTime: "",
  keywords: [],
  content: "",
  status: "published",
  project: "",
  date: new Date().toISOString().slice(0, 10),
});

export const JSON_TEMPLATE = `{
  "url": "how-to-build-a-saas-mvp",
  "title": "How to Build a SaaS MVP in 8 Weeks",
  "metaDescription": "A step-by-step plan for scoping, designing and launching a SaaS MVP with Next.js and Node.js in eight weeks.",
  "category": "Case Study",
  "type": "article",
  "author": "Priyanka Meena",
  "readingTime": 6,
  "keywords": ["SaaS MVP", "Next.js", "startup"],
  "image": "https://example.com/cover.jpg",
  "imageAlt": "Dashboard of a SaaS MVP",
  "status": "published",
  "content": "<p>Intro paragraph…</p><h2>Step 1: Scope</h2><p>…</p>",
  "faqs": [
    { "q": "How much does an MVP cost?", "a": "It depends on scope…" }
  ]
}`;

const pick = (o: Record<string, unknown>, ...keys: string[]) => {
  for (const k of keys) if (o[k] !== undefined && o[k] !== null && o[k] !== "") return o[k];
  return undefined;
};
const s = (v: unknown) => (v === undefined ? "" : String(v));

/** Maps loosely-shaped JSON (from a generator, a spreadsheet export, ChatGPT…) onto the post form. */
export function jsonToForm(o: Record<string, unknown>, base: FormState = emptyForm()): FormState & { categoryName?: string } {
  let content = s(pick(o, "content", "html", "body"));
  const md = pick(o, "markdown", "md");
  if (!content && md) content = marked.parse(String(md), { async: false }) as string;

  const faqs = pick(o, "faqs", "faq");
  if (Array.isArray(faqs) && faqs.length) {
    content +=
      "<h2>Frequently asked questions</h2>" +
      faqs
        .map((f: Record<string, unknown>) => `<h3>${s(pick(f, "q", "question"))}</h3><p>${s(pick(f, "a", "answer"))}</p>`)
        .join("");
  }

  const kw = pick(o, "keywords", "metaKeywords", "tags");
  const keywords = Array.isArray(kw) ? kw.map(String) : kw ? String(kw).split(",").map((t) => t.trim()).filter(Boolean) : base.keywords;

  const date = s(pick(o, "date", "publishDate", "publishedAt"));
  const type = s(pick(o, "type", "postType")).toLowerCase();

  return {
    ...base,
    title: s(pick(o, "title", "heading", "h1")) || base.title,
    slug: s(pick(o, "url", "slug", "path")).replace(/^.*\/blog\//, "").replace(/^\/+|\/+$/g, "") || base.slug,
    description: s(pick(o, "metaDescription", "description", "meta_description", "excerpt")) || base.description,
    categoryName: s(pick(o, "category", "categoryName")) || undefined,
    type: type === "article" ? "article" : type === "blog" ? "blog" : base.type,
    coverImage: s(pick(o, "image", "coverImage", "featuredImage", "thumbnail")) || base.coverImage,
    coverAlt: s(pick(o, "imageAlt", "coverAlt", "alt")) || base.coverAlt,
    author: s(pick(o, "author", "authorName")) || base.author,
    readingTime: s(pick(o, "readingTime", "reading_time", "readTime")).replace(/\D/g, "") || base.readingTime,
    keywords,
    content: content || base.content,
    status: s(pick(o, "status")) === "draft" ? "draft" : base.status,
    project: s(pick(o, "project")) || base.project,
    date: date && !isNaN(+new Date(date)) ? new Date(date).toISOString().slice(0, 10) : base.date,
  };
}
