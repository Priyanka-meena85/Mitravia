import { getStore } from "@/lib/db";
import { assertUuid, handleError, noStoreJson, readJsonObject, refreshSite, requireAdmin, unauthorized } from "@/lib/admin-api";
import { parseCategory } from "@/lib/content";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const id = assertUuid((await params).id);
    const cat = await (await getStore()).updateCategory(id, parseCategory(await readJsonObject(req, 16_384)));
    if (!cat) return noStoreJson({ error: "Category not found." }, 404);
    refreshSite();
    return noStoreJson(cat);
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const id = assertUuid((await params).id);
    const ok = await (await getStore()).deleteCategory(id);
    if (!ok) return noStoreJson({ error: "Category not found." }, 404);
    refreshSite();
    return noStoreJson({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
