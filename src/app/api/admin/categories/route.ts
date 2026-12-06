import { NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { parseCategory } from "@/lib/content";
import { handleError, refreshSite, requireAdmin, unauthorized } from "@/lib/admin-api";


export async function GET() {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const store = await getStore();
    const [cats, posts] = await Promise.all([store.listCategories(), store.listPosts()]);
    return NextResponse.json(cats.map((c) => ({ ...c, count: posts.filter((p) => p.category === c.slug).length })));
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const cat = await (await getStore()).createCategory(parseCategory(await req.json()));
    refreshSite();
    return NextResponse.json(cat, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
