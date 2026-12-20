import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** LIVENESS. The process is running and can answer. Deliberately checks no dependencies. */
export function GET() {
  return NextResponse.json({ ok: true, live: true, timestamp: new Date().toISOString() }, { headers: { "Cache-Control": "no-store" } });
}
