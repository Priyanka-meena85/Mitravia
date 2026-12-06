import { NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { handleError, refreshSite, requireAdmin, unauthorized } from "@/lib/admin-api";
import { parseCategory } from "@/lib/content";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const cat = await (await getStore()).updateCategory((await params).id, parseCategory(await req.json()));
    if (!cat) return NextResponse.json({ error: "Category not found." }, { status: 404 });
    refreshSite();
    return NextResponse.json(cat);
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const ok = await (await getStore()).deleteCategory((await params).id);
    if (!ok) return NextResponse.json({ error: "Category not found." }, { status: 404 });
    refreshSite();
    return NextResponse.json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
