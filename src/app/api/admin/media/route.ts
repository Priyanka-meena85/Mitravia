import { getStore, StoreError } from "@/lib/db";
import { handleError, noStoreJson, requireAdmin, unauthorized } from "@/lib/admin-api";

const MAX_BYTES = 4 * 1024 * 1024; // stays under Vercel's 4.5 MB request limit

/** Detect the real image type from magic bytes — never trust the browser-supplied MIME. */
function sniff(b: Buffer): string | null {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.subarray(0, 6).toString("ascii").startsWith("GIF8")) return "image/gif";
  if (b.subarray(0, 4).toString("ascii") === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  if (b.subarray(4, 12).toString("ascii").match(/^ftyp(avif|avis)/)) return "image/avif";
  return null;
}

export async function GET() {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const media = await (await getStore()).listMedia();
    return noStoreJson(media.map((m) => ({ ...m, url: `/api/media/${m.id}` })));
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return unauthorized();
  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) throw new StoreError("No file uploaded.");
    if (file.size === 0) throw new StoreError("Uploaded image is empty.");
    if (file.size > MAX_BYTES) throw new StoreError("Image is larger than 4 MB. Please compress it first.");
    const data = Buffer.from(await file.arrayBuffer());
    const mime = sniff(data);
    if (!mime) throw new StoreError("Only JPG, PNG, GIF, WebP or AVIF images are allowed.");
    // Reject polyglot files: a valid image header with script/HTML/PHP appended or embedded.
    if (/<\s*script|<\?php|<\s*html|javascript:|onerror\s*=/i.test(data.toString("latin1"))) {
      throw new StoreError("This file contains embedded code and was rejected.");
    }
    const filename = file.name.replace(/[^\w.\- ]/g, "").slice(0, 120) || "image";
    const m = await (await getStore()).saveMedia({ filename, mime, size: data.length }, data);
    return noStoreJson({ ...m, url: `/api/media/${m.id}` }, 201);
  } catch (e) {
    return handleError(e);
  }
}
