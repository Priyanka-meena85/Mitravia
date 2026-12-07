import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, verifySession } from "./auth";
import { StoreError } from "./db";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Defence in depth: the proxy already guards /api/admin, but every handler re-checks the session. */
export async function requireAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return Boolean(await verifySession(token));
}

export function noStoreJson(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export const unauthorized = () => noStoreJson({ error: "Not signed in." }, 401);

export function assertUuid(id: string): string {
  if (!UUID_RE.test(id)) throw new StoreError("Invalid resource id.", 400);
  return id;
}

export async function readJsonObject(req: Request, maxBytes = 1_000_000): Promise<Record<string, unknown>> {
  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > maxBytes) {
    throw new StoreError("Request payload is too large.", 413);
  }

  let raw = "";
  try {
    raw = await req.text();
  } catch {
    throw new StoreError("Unable to read request body.", 400);
  }
  if (Buffer.byteLength(raw, "utf8") > maxBytes) {
    throw new StoreError("Request payload is too large.", 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new StoreError("Invalid JSON payload.", 400);
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new StoreError("JSON object payload required.", 400);
  }
  return parsed as Record<string, unknown>;
}

export function handleError(e: unknown) {
  if (e instanceof StoreError) return noStoreJson({ error: e.message }, e.status);
  console.error(e);
  return noStoreJson({ error: "Something went wrong. Check the server logs." }, 500);
}

/** Refresh every statically generated public page after content changes. */
export const refreshSite = () => revalidatePath("/", "layout");
