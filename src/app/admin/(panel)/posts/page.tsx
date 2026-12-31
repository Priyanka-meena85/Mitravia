"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, FilePlus2, Loader2, Pencil, Search, Trash2 } from "@/components/Icons";
import { api, btn, deleteWithUndo, formatDate, toast } from "@/components/admin/ui";

type Row = { id: string; slug: string; title: string; category: string; type: string; status: string; date: string; updated: string; author: string };
type Cat = { slug: string; name: string };

export default function PostsPage() {
  const [posts, setPosts] = useState<Row[] | null>(null);
  const [cats, setCats] = useState<Cat[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [cat, setCat] = useState("");

  useEffect(() => {
    document.title = "All posts · Admin | Mitravya";
    Promise.all([api<Row[]>("/api/admin/posts"), api<Cat[]>("/api/admin/categories")])
      .then(([p, c]) => {
        setPosts(p);
        setCats(c);
      })
      .catch((e) => toast(e.message, "error"));
  }, []);

  const shown = useMemo(
    () =>
      (posts ?? []).filter(
        (p) =>
          (!q || (p.title + " " + p.slug).toLowerCase().includes(q.toLowerCase())) &&
          (!status || p.status === status) &&
          (!type || p.type === type) &&
          (!cat || p.category === cat)
      ),
    [posts, q, status, type, cat]
  );

  function remove(p: Row) {
    deleteWithUndo({
      message: `Deleted "${p.title}".`,
      hide: () => setPosts((list) => list?.filter((x) => x.id !== p.id) ?? null),
      restore: () => setPosts((list) => (list && !list.some((x) => x.id === p.id) ? [p, ...list] : list)),
      commit: async () => { await api(`/api/admin/posts/${p.id}`, { method: "DELETE" }); },
    });
  }

  const catName = (slug: string) => cats.find((c) => c.slug === slug)?.name ?? slug;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-semibold text-white">All Posts</h1>
          <p className="mt-1 text-sm text-fog">{posts ? `${posts.length} total · ${posts.filter((p) => p.status === "published").length} live` : "Loading…"}</p>
        </div>
        <Link href="/admin/posts/new" className={btn.primary}><FilePlus2 className="h-4 w-4" /> Add new post</Link>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl border border-white/[0.07] bg-ink-2/60 p-4 md:grid-cols-[1fr_repeat(3,170px)]">
        <label className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fog" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or URL…" className="field !pl-9" aria-label="Search posts" />
        </label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="field" aria-label="Filter by status">
          <option value="" className="bg-ink">All statuses</option>
          <option value="published" className="bg-ink">Published</option>
          <option value="draft" className="bg-ink">Draft</option>
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className="field" aria-label="Filter by type">
          <option value="" className="bg-ink">Blogs & articles</option>
          <option value="blog" className="bg-ink">Blogs</option>
          <option value="article" className="bg-ink">Articles</option>
        </select>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="field" aria-label="Filter by category">
          <option value="" className="bg-ink">All categories</option>
          {cats.map((c) => <option key={c.slug} value={c.slug} className="bg-ink">{c.name}</option>)}
        </select>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-2/60">
        {!posts ? (
          <div className="grid h-60 place-items-center"><Loader2 className="h-6 w-6 animate-spin text-fog" /></div>
        ) : shown.length === 0 ? (
          <p className="px-6 py-16 text-center text-fog">No posts match your filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-white/[0.07] text-xs uppercase tracking-[0.14em] text-fog">
                <tr>
                  <th className="px-6 py-3 font-medium">Title</th>
                  <th className="px-3 py-3 font-medium">Category</th>
                  <th className="px-3 py-3 font-medium">Type</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {shown.map((p) => (
                  <tr key={p.id} className="transition hover:bg-white/[0.02]">
                    <td className="max-w-[340px] px-6 py-4">
                      <Link href={`/admin/posts/${p.id}`} className="block truncate font-medium text-white hover:text-cyan">{p.title}</Link>
                      <p className="truncate text-xs text-fog">/blog/{p.slug}</p>
                    </td>
                    <td className="px-3 py-4 text-fog">{catName(p.category)}</td>
                    <td className="px-3 py-4 capitalize text-fog">{p.type}</td>
                    <td className="px-3 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-[11px] ${p.status === "published" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
                        {p.status === "published" ? (new Date(p.date) > new Date() ? "Scheduled" : "Live") : "Draft"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-fog">{formatDate(p.date)}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        {p.status === "published" && (
                          <a href={`/blog/${p.slug}`} target="_blank" className={btn.icon} title="View on site" aria-label={`View ${p.title}`}><ExternalLink className="h-4 w-4" /></a>
                        )}
                        <Link href={`/admin/posts/${p.id}`} className={btn.icon} title="Edit" aria-label={`Edit ${p.title}`}><Pencil className="h-4 w-4" /></Link>
                        <button onClick={() => remove(p)} className={btn.icon + " hover:!border-red-400/40 hover:!text-red-300"} title="Delete" aria-label={`Delete ${p.title}`}><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
