import "server-only";
import { StoreError, type Store } from "./types";

export * from "./types";

let store: Store | undefined;

function isConnectionError(e: unknown): boolean {
  if (e instanceof StoreError) return false;
  if (!e || typeof e !== "object") return false;
  const err = e as { name?: string; code?: string | number; message?: string };
  const name = err.name ?? "";
  const msg = err.message ?? "";
  return (
    name.startsWith("MongoServerSelection") ||
    name.startsWith("MongoNetwork") ||
    name === "MongoNotConnectedError" ||
    /SSL|TLS|tlsv1|ECONNREFUSED|ETIMEDOUT|ENOTFOUND|ReplicaSetNoPrimary/i.test(msg)
  );
}

function withReadFallback(primary: Store, fallback: Store): Store {
  const read = async <T>(op: string, fn: () => Promise<T>, fb: () => Promise<T>): Promise<T> => {
    try {
      return await fn();
    } catch (e) {
      if (isConnectionError(e)) {
        console.warn(`[db] MongoDB unavailable during ${op}; serving bundled fallback.`);
        return fb();
      }
      throw e;
    }
  };

  const write = async <T>(fn: () => Promise<T>): Promise<T> => {
    try {
      return await fn();
    } catch (e) {
      if (isConnectionError(e)) {
        throw new StoreError(
          "Database temporarily unavailable. Check MONGODB_URI and MongoDB Atlas Network Access (allow 0.0.0.0/0).",
          503
        );
      }
      throw e;
    }
  };

  return {
    listPosts: (f) => read("listPosts", () => primary.listPosts(f), () => fallback.listPosts(f)),
    getPostById: (id) => read("getPostById", () => primary.getPostById(id), () => fallback.getPostById(id)),
    getPostBySlug: (slug) => read("getPostBySlug", () => primary.getPostBySlug(slug), () => fallback.getPostBySlug(slug)),
    createPost: (input) => write(() => primary.createPost(input)),
    updatePost: (id, input) => write(() => primary.updatePost(id, input)),
    deletePost: (id) => write(() => primary.deletePost(id)),

    listCategories: () => read("listCategories", () => primary.listCategories(), () => fallback.listCategories()),
    createCategory: (input) => write(() => primary.createCategory(input)),
    updateCategory: (id, input) => write(() => primary.updateCategory(id, input)),
    deleteCategory: (id) => write(() => primary.deleteCategory(id)),

    listMedia: () => read("listMedia", () => primary.listMedia(), () => fallback.listMedia()),
    saveMedia: (meta, data) => write(() => primary.saveMedia(meta, data)),
    getMedia: (id) => read("getMedia", () => primary.getMedia(id), () => fallback.getMedia(id)),
    deleteMedia: (id) => write(() => primary.deleteMedia(id)),
  };
}

/** MongoDB when MONGODB_URI is set (with read fallback to bundled content if Atlas is unreachable at build time). */
export async function getStore(): Promise<Store> {
  if (store) return store;
  const { fileStore } = await import("./file-store");
  if (!process.env.MONGODB_URI) {
    store = fileStore;
    return store;
  }
  const { mongoStore } = await import("./mongo-store");
  store = withReadFallback(mongoStore, fileStore);
  return store;
}
