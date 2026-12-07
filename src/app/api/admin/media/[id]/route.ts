import { getStore } from "@/lib/db";
import { assertUuid, handleError, noStoreJson, requireAdmin, unauthorized } from "@/lib/admin-api";

export async function DELETE(_: Request, { params }: Ctx) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const id = assertUuid((await params).id);
    const ok = await (await getStore()).deleteMedia(id);
    return ok ? noStoreJson({ ok: true }) : noStoreJson({ error: "Image not found." }, 404);
  } catch (e) {
    return handleError(e);
  }
}

type Ctx = { params: Promise<{ id: string }> };
