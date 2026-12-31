"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Loader2, Trash2, UploadCloud } from "@/components/Icons";
import { api, btn, deleteWithUndo, formatBytes, formatDate, toast } from "@/components/admin/ui";
import { uploadImage } from "@/components/admin/ImageField";

type M = { id: string; url: string; filename: string; size: number; createdAt: string };

export default function MediaPage() {
  const [items, setItems] = useState<M[] | null>(null);
  const [uploading, setUploading] = useState(0);
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const load = () => api<M[]>("/api/admin/media").then(setItems).catch((e) => toast(e.message, "error"));
  useEffect(() => {
    document.title = "Media · Admin | Mitravya";
    load();
  }, []);

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    const list = [...files];
    setUploading(list.length);
    let ok = 0;
    for (const f of list) {
      try {
        await uploadImage(f);
        ok++;
      } catch (e) {
        toast(`${f.name}: ${(e as Error).message}`, "error");
      }
      setUploading((n) => n - 1);
    }
    if (ok) toast(`Uploaded ${ok} image${ok === 1 ? "" : "s"}.`);
    if (input.current) input.current.value = "";
    load();
  }

  function remove(m: M) {
    deleteWithUndo({
      message: `Deleted ${m.filename}. Posts using it will show a broken image.`,
      hide: () => setItems((x) => x?.filter((i) => i.id !== m.id) ?? null),
      restore: () => setItems((x) => (x && !x.some((i) => i.id === m.id) ? [m, ...x] : x)),
      commit: async () => { await api(`/api/admin/media/${m.id}`, { method: "DELETE" }); },
    });
  }

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-semibold text-white">Media Library</h1>
      <p className="mt-1 text-sm text-fog">Upload images for post covers and content.</p>

      <button
        type="button"
        onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files); }}
        className={`mt-6 flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed p-12 transition ${drag ? "border-violet bg-violet/10" : "border-white/10 bg-ink-2/40 hover:border-white/25"}`}
      >
        {uploading ? <Loader2 className="h-10 w-10 animate-spin text-violet" /> : <UploadCloud className="h-10 w-10 text-fog" />}
        <p className="mt-4 font-medium text-white">{uploading ? `Uploading ${uploading}…` : "Drop images here or click to upload"}</p>
        <p className="mt-1 text-xs text-fog">JPG, PNG, GIF, WebP or AVIF · up to 4 MB each · multiple allowed</p>
      </button>
      <input ref={input} type="file" multiple accept="image/jpeg,image/png,image/gif,image/webp,image/avif" className="hidden" onChange={(e) => upload(e.target.files)} />

      {!items ? (
        <div className="grid h-40 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-fog" /></div>
      ) : items.length === 0 ? (
        <p className="py-16 text-center text-fog">No images yet.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((m) => (
            <figure key={m.id} className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-2/60">
              <div className="relative aspect-video overflow-hidden bg-white/[0.03]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.url} alt={m.filename} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <figcaption className="p-3">
                <p className="truncate text-sm text-white">{m.filename}</p>
                <p className="text-[11px] text-fog">{formatBytes(m.size)} · {formatDate(m.createdAt)}</p>
                <div className="mt-3 flex gap-2">
                  <button
                    className={btn.ghost + " flex-1 !px-2 !py-1.5 !text-xs"}
                    onClick={() => navigator.clipboard.writeText(location.origin + m.url).then(() => toast("Image URL copied."))}
                  >
                    <Copy className="h-3.5 w-3.5" /> Copy URL
                  </button>
                  <button className={btn.icon + " !h-8 !w-8 hover:!border-red-400/40 hover:!text-red-300"} onClick={() => remove(m)} aria-label={`Delete ${m.filename}`}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
