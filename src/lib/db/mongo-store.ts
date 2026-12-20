import { MongoClient, Binary, type Db } from "mongodb";
import { randomUUID } from "node:crypto";
import type { Category, Media, Post, PostInput, Store } from "./types";
import { StoreError } from "./types";
import { seedCategories, seedPosts } from "./seed";

const g = globalThis as typeof globalThis & { _mvMongo?: Promise<Db>; _mvMongoDownUntil?: number };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const COOLDOWN_MS = 30_000;

async function connect(): Promise<Db> {
  const client = new MongoClient(process.env.MONGODB_URI!, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 4000,
    connectTimeoutMS: 4000,
    socketTimeoutMS: 15000,
    family: 4,
  });
  await client.connect();
  const db = client.db(process.env.MONGODB_DB || "mitravia");
  await Promise.all([
    db.collection("posts").createIndex({ id: 1 }, { unique: true }),
    db.collection("posts").createIndex({ slug: 1 }, { unique: true }),
    db.collection("posts").createIndex({ status: 1, date: -1 }),
    db.collection("categories").createIndex({ id: 1 }, { unique: true }),
    db.collection("categories").createIndex({ slug: 1 }, { unique: true }),
    db.collection("media").createIndex({ id: 1 }, { unique: true }),
  ]);
  // Seed once on a brand-new database.
  const meta = db.collection<{ _id: string }>("meta");
  const seeded = await meta.findOne({ _id: "seeded" });
  if (!seeded) {
    await meta.insertOne({ _id: "seeded" });
    if ((await db.collection("categories").countDocuments()) === 0)
      await db.collection("categories").insertMany(seedCategories.map((c) => ({ ...c, id: randomUUID() })));
    const posts = seedPosts();
    if (posts.length && (await db.collection("posts").countDocuments()) === 0) await db.collection("posts").insertMany(posts);
  }
  return db;
}

function db() {
  if (g._mvMongoDownUntil && Date.now() < g._mvMongoDownUntil) {
    const err = new Error("MongoDB temporarily in cooldown after connection failure");
    err.name = "MongoNetworkError";
    return Promise.reject(err);
  }
  if (!g._mvMongo) {
    g._mvMongo = connect().catch((e) => {
      g._mvMongo = undefined;
      g._mvMongoDownUntil = Date.now() + COOLDOWN_MS;
      throw e;
    });
  }
  return g._mvMongo;
}

/** Shared connection for other server modules (security state, readiness probe). */
export const getMongoDb = db;

const noId = { projection: { _id: 0 } } as const;
const dup = (e: unknown, msg: string) => {
  if ((e as { code?: number }).code === 11000) throw new StoreError(msg, 409);
  throw e;
};

export const mongoStore: Store = {
  async listPosts(f = {}) {
    const q: Record<string, string> = {};
    if (f.status) q.status = f.status;
    if (f.type) q.type = f.type;
    if (f.category) q.category = f.category;
    return (await db()).collection<Post>("posts").find(q, noId).sort({ date: -1 }).toArray();
  },
  async getPostById(id) {
    if (!UUID_RE.test(id)) return null;
    return (await db()).collection<Post>("posts").findOne({ id }, noId);
  },
  async getPostBySlug(slug) {
    if (!/^[a-z0-9-]+$/.test(slug) || slug.length > 120) return null;
    return (await db()).collection<Post>("posts").findOne({ slug }, noId);
  },
  async createPost(input: PostInput) {
    const post: Post = { ...input, id: randomUUID(), updated: new Date().toISOString() };
    try {
      await (await db()).collection<Post>("posts").insertOne({ ...post });
    } catch (e) {
      dup(e, `The URL "/blog/${input.slug}" is already used by another post.`);
    }
    return post;
  },
  async updatePost(id, input) {
    if (!UUID_RE.test(id)) return null;
    const post: Post = { ...input, id, updated: new Date().toISOString() };
    try {
      const r = await (await db()).collection<Post>("posts").replaceOne({ id }, post);
      return r.matchedCount ? post : null;
    } catch (e) {
      return dup(e, `The URL "/blog/${input.slug}" is already used by another post.`);
    }
  },
  async deletePost(id) {
    if (!UUID_RE.test(id)) return false;
    return (await (await db()).collection("posts").deleteOne({ id })).deletedCount === 1;
  },

  async listCategories() {
    return (await db()).collection<Category>("categories").find({}, noId).sort({ name: 1 }).toArray();
  },
  async createCategory(input) {
    const c = { ...input, id: randomUUID() };
    try {
      await (await db()).collection<Category>("categories").insertOne({ ...c });
    } catch (e) {
      dup(e, "A category with this slug already exists.");
    }
    return c;
  },
  async updateCategory(id, input) {
    if (!UUID_RE.test(id)) return null;
    const d = await db();
    const old = await d.collection<Category>("categories").findOne({ id });
    if (!old) return null;
    try {
      await d.collection<Category>("categories").updateOne({ id }, { $set: input });
    } catch (e) {
      dup(e, "A category with this slug already exists.");
    }
    if (old.slug !== input.slug) await d.collection("posts").updateMany({ category: old.slug }, { $set: { category: input.slug } });
    return { ...input, id };
  },
  async deleteCategory(id) {
    if (!UUID_RE.test(id)) return false;
    const d = await db();
    const c = await d.collection<Category>("categories").findOne({ id });
    if (!c) return false;
    const used = await d.collection("posts").countDocuments({ category: c.slug });
    if (used) throw new StoreError(`"${c.name}" is used by ${used} post(s). Move them to another category first.`, 409);
    return (await d.collection("categories").deleteOne({ id })).deletedCount === 1;
  },

  async listMedia() {
    return (await db()).collection<Media>("media").find({}, { projection: { _id: 0, data: 0 } }).sort({ createdAt: -1 }).toArray();
  },
  async saveMedia(meta, data) {
    const m: Media = { ...meta, id: randomUUID(), createdAt: new Date().toISOString() };
    await (await db()).collection("media").insertOne({ ...m, data: new Binary(data) });
    return m;
  },
  async getMedia(id) {
    if (!UUID_RE.test(id)) return null;
    const doc = await (await db()).collection("media").findOne({ id }, noId);
    if (!doc) return null;
    const { data, ...meta } = doc as unknown as Media & { data: Binary };
    return { meta, data: Buffer.from(data.buffer) };
  },
  async deleteMedia(id) {
    if (!UUID_RE.test(id)) return false;
    return (await (await db()).collection("media").deleteOne({ id })).deletedCount === 1;
  },
};
