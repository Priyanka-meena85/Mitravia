import { NextResponse } from "next/server";
import { adminConfigured } from "@/lib/auth";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    {
      ok: true,
      siteUrl: site.url,
      storage: process.env.MONGODB_URI ? "mongodb" : "local",
      adminReady: adminConfigured(),
      emailReady: Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL),
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
