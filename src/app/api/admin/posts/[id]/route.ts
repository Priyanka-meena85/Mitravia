import { NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { parsePostInput } from "@/lib/content";
import { handleError, refreshSite, requireAdmin, unauthorized } from "@/lib/admin-api";

type Ctx = { params: Promise<{ id: string }> };
const notFound = () => NextResponse.json({ error: "Post not found." }, { status: 404 });

export async function GET(_: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const post = await (await getStore()).getPostById((await params).id);
    return post ? NextResponse.json(post) : notFound();
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const store = await getStore();
    const input = parsePostInput(await req.json(), await store.listCategories());
    const post = await store.updatePost((await params).id, input);
    if (!post) return notFound();
    refreshSite();
    return NextResponse.json(post);
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const ok = await (await getStore()).deletePost((await params).id);
    if (!ok) return notFound();
    refreshSite();
    return NextResponse.json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
