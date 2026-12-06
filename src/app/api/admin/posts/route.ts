import { NextResponse } from "next/server";
import { getStore } from "@/lib/db";
import { parsePostInput } from "@/lib/content";
import { handleError, refreshSite, requireAdmin, unauthorized } from "@/lib/admin-api";

export async function GET() {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const posts = await (await getStore()).listPosts();
    // the list view doesn't need full HTML bodies
    return NextResponse.json(posts.map(({ content, ...p }) => ({ ...p, words: content.length })));
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const store = await getStore();
    const input = parsePostInput(await req.json(), await store.listCategories());
    const post = await store.createPost(input);
    refreshSite();
    return NextResponse.json(post, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}
