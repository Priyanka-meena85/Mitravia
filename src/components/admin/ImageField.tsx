"use client";

import { useRef, useState } from "react";
import { ImagePlus, Images, Loader2, Trash2, Upload } from "@/components/Icons";
import { api, btn, Modal, toast } from "./ui";

type MediaItem = { id: string; url: string; filename: string };

export async function uploadImage(file: File) {
  const fd = new FormData();
  fd.append("file", file);
  return api<MediaItem>("/api/admin/media", { method: "POST", body: fd });
}

export default function ImageField({ value, onChange }: { value?: string; onChange: (url: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [library, setLibrary] = useState<MediaItem[] | null>(null);
  const [open, setOpen] = useState(false);

  async function onFile(f?: File) {
    if (!f) return;
    setBusy(true);
    try {
      const m = await uploadImage(f);
      onChange(m.url);
      toast("Image uploaded");
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  async function openLibrary() {
    setOpen(true);
    try {
      setLibrary(await api<MediaItem[]>("/api/admin/media"));
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  return (
    <div>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          onFile(e.dataTransfer.files[0]);
        }}
        className="flex flex-col gap-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 sm:flex-row sm:items-center"
      >
        <div className="relative grid h-28 w-full shrink-0 place-items-center overflow-hidden rounded-xl bg-white/[0.04] sm:w-48">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : busy ? (
            <Loader2 className="h-6 w-6 animate-spin text-fog" />
          ) : (
            <ImagePlus className="h-7 w-7 text-fog" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => input.current?.click()} className={btn.ghost} disabled={busy}>
              <Upload className="h-4 w-4" /> {value ? "Replace" : "Upload image"}
            </button>
            <button type="button" onClick={openLibrary} className={btn.ghost}>
              <Images className="h-4 w-4" /> Choose from library
            </button>
            {value && (
              <button type="button" onClick={() => onChange("")} className={btn.danger}>
                <Trash2 className="h-4 w-4" /> Remove
              </button>
            )}
          </div>
          <p className="mt-2 text-xs text-fog">Drag & drop or upload · JPG, PNG, GIF, WebP or AVIF · Max 4 MB · 1600×800 recommended</p>
          <input
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="…or paste an https:// image URL"
            className="mt-2 w-full rounded-lg border border-white/10 bg-transparent px-3 py-1.5 text-xs text-fog outline-none focus:border-violet/60"
          />
        </div>
        <input ref={input} type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/avif" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Media library" wide>
        {!library ? (
          <div className="grid h-40 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-fog" /></div>
        ) : library.length === 0 ? (
          <p className="py-10 text-center text-fog">No images yet — upload one first.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {library.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  onChange(m.url);
                  setOpen(false);
                }}
                className="group overflow-hidden rounded-xl border border-white/10 text-left hover:border-violet"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.url} alt="" className="aspect-video w-full object-cover transition group-hover:scale-105" />
                <p className="truncate px-2 py-1.5 text-xs text-fog">{m.filename}</p>
              </button>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
