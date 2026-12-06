import { NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { handleError, requireAdmin, unauthorized } from "@/lib/admin-api";

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const ok = await (await getStore()).deleteMedia((await params).id);
    return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Image not found." }, { status: 404 });
  } catch (e) {
    return handleError(e);
  }
}
