import { getStore } from "@/lib/db";
import { parseCategory } from "@/lib/content";
import { handleError, noStoreJson, readJsonObject, refreshSite, requireAdmin, unauthorized } from "@/lib/admin-api";

export async function GET() {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const store = await getStore();
    const [cats, posts] = await Promise.all([store.listCategories(), store.listPosts()]);
    return noStoreJson(cats.map((c) => ({ ...c, count: posts.filter((p) => p.category === c.slug).length })));
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const cat = await (await getStore()).createCategory(parseCategory(await readJsonObject(req, 16_384)));
    refreshSite();
    return noStoreJson(cat, 201);
  } catch (e) {
    return handleError(e);
  }
}
