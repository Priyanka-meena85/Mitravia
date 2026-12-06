import "server-only";
import type { Store } from "./types";

export * from "./types";

let store: Store | undefined;

/** MongoDB when MONGODB_URI is set (required on Vercel); otherwise local JSON files in /data. */
export async function getStore(): Promise<Store> {
  if (store) return store;
  store = process.env.MONGODB_URI ? (await import("./mongo-store")).mongoStore : (await import("./file-store")).fileStore;
  return store;
}
