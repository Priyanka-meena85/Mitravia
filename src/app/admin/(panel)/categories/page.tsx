"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Loader2, Pencil, Plus, Save, Trash2, X } from "@/components/Icons";
import { api, btn, toast } from "@/components/admin/ui";

type Cat = { id: string; slug: string; name: string; description: string; count: number };
const blank = { name: "", slug: "", description: "" };
const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/[\s-]+/g, "-");

export default function CategoriesPage() {
  const [cats, setCats] = useState<Cat[] | null>(null);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = () => api<Cat[]>("/api/admin/categories").then(setCats).catch((e) => toast(e.message, "error"));
  useEffect(() => {
    document.title = "Categories · Admin | Mitravya";
    load();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (editing) await api(`/api/admin/categories/${editing}`, { method: "PUT", json: form });
      else await api("/api/admin/categories", { method: "POST", json: form });
      toast(editing ? "Category updated." : "Category added.");
      setForm(blank);
      setEditing(null);
      load();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  }

  async function remove(c: Cat) {
    if (!confirm(`Delete category "${c.name}"?`)) return;
    try {
      await api(`/api/admin/categories/${c.id}`, { method: "DELETE" });
      toast("Category deleted.");
      load();
    } catch (e) {
      toast((e as Error).message, "error");
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-semibold text-white">Categories</h1>
      <p className="mt-1 text-sm text-fog">Each category gets its own SEO page at /blog/category/…</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        <form onSubmit={submit} className="h-fit rounded-2xl border border-white/[0.07] bg-ink-2/60 p-6 lg:sticky lg:top-24">
          <h2 className="font-semibold text-white">{editing ? "Edit category" : "Add category"}</h2>
          <label className="label mt-5" htmlFor="cname">Name</label>
          <input id="cname" className="field" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value, slug: editing ? f.slug : slugify(e.target.value) }))} placeholder="e.g. Web Development" />
          <label className="label mt-4" htmlFor="cslug">URL slug</label>
          <input id="cslug" className="field" value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: slugify(e.target.value) }))} placeholder="web-development" />
          <label className="label mt-4" htmlFor="cdesc">Description</label>
          <textarea id="cdesc" className="field min-h-[90px]" maxLength={300} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Shown on the category page and in Google results" />
          <div className="mt-5 flex gap-2">
            <button className={btn.primary + " flex-1"} disabled={busy}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : editing ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editing ? "Save changes" : "Add category"}
            </button>
            {editing && (
              <button type="button" className={btn.ghost} onClick={() => { setEditing(null); setForm(blank); }} aria-label="Cancel edit"><X className="h-4 w-4" /></button>
            )}
          </div>
        </form>

        <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-2/60">
          {!cats ? (
            <div className="grid h-60 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-fog" /></div>
          ) : (
            <ul className="divide-y divide-white/[0.05]">
              {cats.map((c) => (
                <li key={c.id} className="flex items-center gap-4 px-6 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-white">{c.name} <span className="ml-2 rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] text-fog">{c.count} post{c.count === 1 ? "" : "s"}</span></p>
                    <p className="truncate text-xs text-fog">/blog/category/{c.slug}{c.description ? ` · ${c.description}` : ""}</p>
                  </div>
                  {c.count > 0 && <a href={`/blog/category/${c.slug}`} target="_blank" className={btn.icon} aria-label={`View ${c.name}`}><ExternalLink className="h-4 w-4" /></a>}
                  <button className={btn.icon} onClick={() => { setEditing(c.id); setForm({ name: c.name, slug: c.slug, description: c.description }); }} aria-label={`Edit ${c.name}`}><Pencil className="h-4 w-4" /></button>
                  <button className={btn.icon + " hover:!border-red-400/40 hover:!text-red-300"} onClick={() => remove(c)} aria-label={`Delete ${c.name}`}><Trash2 className="h-4 w-4" /></button>
                </li>
              ))}
              {cats.length === 0 && <li className="px-6 py-16 text-center text-fog">No categories yet.</li>}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
