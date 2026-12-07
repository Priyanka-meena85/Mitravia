import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { Category, Media, Post, PostFilter, PostInput, Store } from "./types";
import { StoreError } from "./types";
import { seedCategories, seedPosts } from "./seed";

type DB = { posts: Post[]; categories: Category[]; media: Media[] };

const DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DIR, "db.json");
const UPLOADS = path.join(DIR, "uploads");

let queue: Promise<unknown> = Promise.resolve();

async function read(): Promise<DB> {
  if (!existsSync(DB_FILE)) {
    const db: DB = {
      posts: seedPosts(),
      categories: seedCategories.map((c) => ({ ...c, id: randomUUID() })),
      media: [],
    };
    try {
      await write(db);
    } catch {
      /* read-only filesystem (e.g. during a serverless build) — serve the seed in memory */
    }
    return db;
  }
  return JSON.parse(await fs.readFile(DB_FILE, "utf8"));
}

async function write(db: DB) {
  if (process.env.VERCEL) {
    throw new StoreError("Saving needs a database on Vercel. Add MONGODB_URI in your Vercel environment variables.", 503);
  }
  await fs.mkdir(DIR, { recursive: true });
  const tmp = DB_FILE + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(db, null, 2));
  await fs.rename(tmp, DB_FILE);
}

/** Serialise read-modify-write cycles so concurrent saves can't clobber each other. */
function mutate<T>(fn: (db: DB) => T | Promise<T>): Promise<T> {
  const run = queue.then(async () => {
    const db = await read();
    const result = await fn(db);
    await write(db);
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const byDate = (a: Post, b: Post) => +new Date(b.date) - +new Date(a.date);
const assertUniqueSlug = (db: DB, slug: string, id?: string) => {
  if (db.posts.some((p) => p.slug === slug && p.id !== id)) throw new StoreError(`The URL "/blog/${slug}" is already used by another post.`, 409);
};

export const fileStore: Store = {
  async listPosts(f: PostFilter = {}) {
    const db = await read();
    return db.posts
      .filter((p) => (!f.status || p.status === f.status) && (!f.type || p.type === f.type) && (!f.category || p.category === f.category))
      .sort(byDate);
  },
  async getPostById(id) {
    if (!UUID_RE.test(id)) return null;
    return (await read()).posts.find((p) => p.id === id) ?? null;
  },
  async getPostBySlug(slug) {
    if (!/^[a-z0-9-]+$/.test(slug) || slug.length > 120) return null;
    return (await read()).posts.find((p) => p.slug === slug) ?? null;
  },
  createPost(input: PostInput) {
    return mutate((db) => {
      assertUniqueSlug(db, input.slug);
      const post: Post = { ...input, id: randomUUID(), updated: new Date().toISOString() };
      db.posts.push(post);
      return post;
    });
  },
  updatePost(id, input) {
    if (!UUID_RE.test(id)) return Promise.resolve(null);
    return mutate((db) => {
      const i = db.posts.findIndex((p) => p.id === id);
      if (i < 0) return null;
      assertUniqueSlug(db, input.slug, id);
      db.posts[i] = { ...input, id, updated: new Date().toISOString() };
      return db.posts[i];
    });
  },
  deletePost(id) {
    if (!UUID_RE.test(id)) return Promise.resolve(false);
    return mutate((db) => {
      const n = db.posts.length;
      db.posts = db.posts.filter((p) => p.id !== id);
      return db.posts.length < n;
    });
  },

  async listCategories() {
    return (await read()).categories.sort((a, b) => a.name.localeCompare(b.name));
  },
  createCategory(input) {
    return mutate((db) => {
      if (db.categories.some((c) => c.slug === input.slug)) throw new StoreError("A category with this slug already exists.", 409);
      const c = { ...input, id: randomUUID() };
      db.categories.push(c);
      return c;
    });
  },
  updateCategory(id, input) {
    if (!UUID_RE.test(id)) return Promise.resolve(null);
    return mutate((db) => {
      const c = db.categories.find((x) => x.id === id);
      if (!c) return null;
      if (db.categories.some((x) => x.slug === input.slug && x.id !== id)) throw new StoreError("A category with this slug already exists.", 409);
      if (c.slug !== input.slug) db.posts.forEach((p) => p.category === c.slug && (p.category = input.slug));
      Object.assign(c, input);
      return c;
    });
  },
  deleteCategory(id) {
    if (!UUID_RE.test(id)) return Promise.resolve(false);
    return mutate((db) => {
      const c = db.categories.find((x) => x.id === id);
      if (!c) return false;
      const used = db.posts.filter((p) => p.category === c.slug).length;
      if (used) throw new StoreError(`"${c.name}" is used by ${used} post(s). Move them to another category first.`, 409);
      db.categories = db.categories.filter((x) => x.id !== id);
      return true;
    });
  },

  async listMedia() {
    return (await read()).media.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async saveMedia(meta, data) {
    const m: Media = { ...meta, id: randomUUID(), createdAt: new Date().toISOString() };
    await mutate(async (db) => {
      await fs.mkdir(UPLOADS, { recursive: true });
      await fs.writeFile(path.join(UPLOADS, m.id), data);
      db.media.push(m);
    });
    return m;
  },
  async getMedia(id) {
    if (!UUID_RE.test(id)) return null;
    const meta = (await read()).media.find((m) => m.id === id);
    if (!meta) return null;
    try {
      return { meta, data: await fs.readFile(path.join(UPLOADS, id)) };
    } catch {
      return null;
    }
  },
  deleteMedia(id) {
    if (!UUID_RE.test(id)) return Promise.resolve(false);
    return mutate(async (db) => {
      const n = db.media.length;
      db.media = db.media.filter((m) => m.id !== id);
      if (db.media.length < n) await fs.rm(path.join(UPLOADS, id), { force: true });
      return db.media.length < n;
    });
  },
};
