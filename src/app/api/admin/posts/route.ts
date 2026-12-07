import { getStore } from "@/lib/db";
import { handleError, noStoreJson, readJsonObject, refreshSite, requireAdmin, unauthorized } from "@/lib/admin-api";
import { parsePostInput } from "@/lib/content";

export async function GET() {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const posts = await (await getStore()).listPosts();
    // the list view doesn't need full HTML bodies
    return noStoreJson(posts.map(({ content, ...p }) => ({ ...p, words: content.length })));
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const store = await getStore();
    const input = parsePostInput(await readJsonObject(req, 1_000_000), await store.listCategories());
    const post = await store.createPost(input);
    refreshSite();
    return noStoreJson(post, 201);
  } catch (e) {
    return handleError(e);
  }
}
