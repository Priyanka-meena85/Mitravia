import sanitizeHtml from "sanitize-html";
import { marked } from "marked";
import type { Category, PostInput, PostStatus, PostType } from "./db/types";
import { StoreError } from "./db/types";

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-")
    .slice(0, 90);

const SAFE_STYLE = {
  color: [/^#[0-9a-f]{3,8}$/i, /^rgba?\([\d\s.,%]+\)$/i],
  "background-color": [/^#[0-9a-f]{3,8}$/i, /^rgba?\([\d\s.,%]+\)$/i],
  "text-align": [/^(left|right|center|justify)$/],
  "font-weight": [/^(bold|normal|\d{3})$/],
  "font-style": [/^(italic|normal)$/],
  "text-decoration": [/^[a-z\s-]+$/],
  width: [/^\d+(\.\d+)?(px|%|em|rem)?$/],
  height: [/^\d+(\.\d+)?(px|%|em|rem)?$/],
};

export function sanitizeContent(html: string) {
  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "h1", "h2", "figure", "figcaption", "iframe", "span", "u", "s", "sub", "sup", "mark", "video", "source", "del", "ins", "input"]),
    allowedAttributes: {
      "*": ["style", "id", "class"],
      a: ["href", "name", "target", "rel", "title"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      iframe: ["src", "width", "height", "allow", "allowfullscreen", "frameborder", "title"],
      video: ["src", "controls", "width", "height", "poster"],
      source: ["src", "type"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan", "scope"],
      input: ["type", "checked", "disabled"],
      code: ["class"],
    },
    allowedStyles: { "*": SAFE_STYLE },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "player.vimeo.com", "www.loom.com"],
    exclusiveFilter: (frame) => frame.tag === "input" && frame.attribs.type !== "checkbox",
    transformTags: {
      img: (tag, attribs) => ({ tagName: tag, attribs: { ...attribs, loading: "lazy" } }),
    },
  });
}

const stripTags = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ");

export const readingTimeOf = (html: string) =>
  Math.max(1, Math.round(stripTags(html).split(/\s+/).filter(Boolean).length / 220));

/** Adds anchor ids to h2/h3, collects a table of contents and opens external links in a new tab. */
export function processHtml(html: string) {
  const headings: { id: string; text: string }[] = [];
  const seen = new Map<string, number>();
  let out = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_m, level: string, attrs: string, inner: string) => {
    const text = stripTags(inner).replace(/\s+/g, " ").trim();
    let id = slugify(text) || "section";
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n) id = `${id}-${n}`;
    if (level === "2") headings.push({ id, text });
    const cleanAttrs = attrs.replace(/\sid="[^"]*"/i, "");
    return `<h${level}${cleanAttrs} id="${id}"><a href="#${id}" class="anchor" aria-hidden="true">#</a>${inner}</h${level}>`;
  });
  out = out.replace(/<a ([^>]*href="https?:\/\/[^"]+"[^>]*)>/gi, (m, attrs: string) =>
    /target=/.test(attrs) ? m : `<a ${attrs} target="_blank" rel="noopener noreferrer">`
  );
  return { html: out, headings };
}

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Validates and normalises a post payload coming from the admin panel. */
export function parsePostInput(body: Record<string, unknown>, categories: Category[]): PostInput {
  const title = str(body.title, 200);
  if (!title) throw new StoreError("Title is required.");
  const slug = slugify(str(body.slug, 120) || title);
  if (!slug) throw new StoreError("URL slug is required.");
  const description = str(body.description, 320);
  if (!description) throw new StoreError("Meta description is required.");
  const category = str(body.category, 100);
  if (!categories.some((c) => c.slug === category)) throw new StoreError("Please choose a valid category.");

  let content = typeof body.content === "string" ? body.content : "";
  if (!content.trim() && typeof body.markdown === "string") content = marked.parse(body.markdown, { async: false }) as string;
  content = sanitizeContent(content.slice(0, 500_000));
  if (!stripTags(content).trim()) throw new StoreError("Content can't be empty.");

  const keywords = (Array.isArray(body.keywords) ? body.keywords : str(body.keywords, 1000).split(","))
    .map((k) => String(k).trim())
    .filter(Boolean)
    .slice(0, 20);

  const rt = Number(body.readingTime);
  const date = str(body.date, 40);
  const cover = str(body.coverImage, 1000);
  if (cover && !/^(https:\/\/|\/api\/media\/)/.test(cover)) throw new StoreError("Image must be an uploaded image or an https:// URL.");

  return {
    title,
    slug,
    description,
    category,
    type: (body.type === "article" ? "article" : "blog") as PostType,
    coverImage: cover || undefined,
    coverAlt: str(body.coverAlt, 200) || undefined,
    author: str(body.author, 100) || "Priyanka Meena",
    readingTime: Number.isFinite(rt) && rt > 0 ? Math.min(Math.round(rt), 120) : undefined,
    keywords,
    content,
    status: (body.status === "draft" ? "draft" : "published") as PostStatus,
    project: str(body.project, 100) || undefined,
    date: date && !isNaN(+new Date(date)) ? new Date(date).toISOString() : new Date().toISOString(),
  };
}

export function parseCategory(body: Record<string, unknown>) {
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
  if (!name) throw new StoreError("Category name is required.");
  const slug = slugify(typeof body.slug === "string" && body.slug.trim() ? body.slug : name);
  if (!slug) throw new StoreError("Category URL slug is required.");
  const description = typeof body.description === "string" ? body.description.trim().slice(0, 300) : "";
  return { name, slug, description };
}
