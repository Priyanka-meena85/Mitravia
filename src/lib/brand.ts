import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const cache = new Map<string, string>();

/** Official logo artwork as a data URI for next/og ImageResponse (no network fetch needed). */
export function brandAsset(file: "mark.png" | "wordmark.png"): string {
  let v = cache.get(file);
  if (!v) {
    v = `data:image/png;base64,${readFileSync(join(process.cwd(), "public", "brand", file)).toString("base64")}`;
    cache.set(file, v);
  }
  return v;
}
