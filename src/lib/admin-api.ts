import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, verifySession } from "./auth";
import { StoreError } from "./db";

/** Defence in depth: the proxy already guards /api/admin, but every handler re-checks the session. */
export async function requireAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return Boolean(await verifySession(token));
}

export const unauthorized = () => NextResponse.json({ error: "Not signed in." }, { status: 401 });

export function handleError(e: unknown) {
  if (e instanceof StoreError) return NextResponse.json({ error: e.message }, { status: e.status });
  console.error(e);
  return NextResponse.json({ error: "Something went wrong. Check the server logs." }, { status: 500 });
}

/** Refresh every statically generated public page after content changes. */
export const refreshSite = () => revalidatePath("/", "layout");
