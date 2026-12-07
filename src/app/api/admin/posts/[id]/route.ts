import { getStore } from "@/lib/db";
import { assertUuid, handleError, noStoreJson, readJsonObject, refreshSite, requireAdmin, unauthorized } from "@/lib/admin-api";
import { parsePostInput } from "@/lib/content";

type Ctx = { params: Promise<{ id: string }> };
const notFound = () => noStoreJson({ error: "Post not found." }, 404);

export async function GET(_: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const id = assertUuid((await params).id);
    const post = await (await getStore()).getPostById(id);
    return post ? noStoreJson(post) : notFound();
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const id = assertUuid((await params).id);
    const store = await getStore();
    const input = parsePostInput(await readJsonObject(req, 1_000_000), await store.listCategories());
    const post = await store.updatePost(id, input);
    if (!post) return notFound();
    refreshSite();
    return noStoreJson(post);
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const id = assertUuid((await params).id);
    const ok = await (await getStore()).deletePost(id);
    if (!ok) return notFound();
    refreshSite();
    return noStoreJson({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
