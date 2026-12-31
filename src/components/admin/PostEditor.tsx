"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Braces, Check, ExternalLink, Loader2, Rocket, Save, Sparkles, Trash2 } from "@/components/Icons";
import RichEditor from "./RichEditor";
import TagInput from "./TagInput";
import ImageField from "./ImageField";
import { api, btn, deleteWithUndo, Modal, toast } from "./ui";
import { emptyForm, JSON_TEMPLATE, jsonToForm, type FormState } from "./json-import";
import { projects } from "@/lib/projects";

const SITE_HOST = (/vercel\.app/.test(process.env.NEXT_PUBLIC_SITE_URL || "") ? "" : process.env.NEXT_PUBLIC_SITE_URL || "https://www.mitravya.com")
  .replace(/^https?:\/\//, "") || "www.mitravya.com";

type Category = { id: string; slug: string; name: string };

const slugify = (v: string) => v.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9\s-]/g, "").trim().replace(/[\s-]+/g, "-").slice(0, 90);

function Counter({ n, ideal, max }: { n: number; ideal: [number, number]; max: number }) {
  const color = n === 0 ? "text-fog" : n >= ideal[0] && n <= ideal[1] ? "text-emerald-400" : n > max ? "text-red-400" : "text-gold";
  return <span className={`text-[11px] tabular-nums ${color}`}>{n} / {ideal[1]}</span>;
}

function Row({ label, hint, children, htmlFor }: { label: string; hint?: React.ReactNode; children: React.ReactNode; htmlFor?: string }) {
  return (
    <div className="grid gap-2 border-b border-white/[0.05] py-4 md:grid-cols-[180px_1fr] md:gap-6">
      <div>
        <label htmlFor={htmlFor} className="text-sm font-semibold text-white">{label}</label>
        {hint && <div className="mt-0.5 text-xs text-fog">{hint}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export default function PostEditor({ id }: { id?: string }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [cats, setCats] = useState<Category[]>([]);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState<null | "draft" | "published">(null);
  const [slugTouched, setSlugTouched] = useState(Boolean(id));
  const [dirty, setDirty] = useState(false);
  const [jsonOpen, setJsonOpen] = useState(false);
  const [jsonText, setJsonText] = useState("");
  const [jsonBusy, setJsonBusy] = useState(false);
  const [flash, setFlash] = useState<null | "draft" | "published">(null);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const [savedStatus, setSavedStatus] = useState<string | null>(null);

  const set = useCallback(<K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setDirty(true);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const c = await api<Category[]>("/api/admin/categories");
        setCats(c);
        if (id) {
          const p = await api<FormState & { readingTime?: number; keywords: string[]; slug: string; status: string }>(`/api/admin/posts/${id}`);
          setForm({ ...emptyForm(), ...p, coverImage: p.coverImage ?? "", coverAlt: p.coverAlt ?? "", project: p.project ?? "", readingTime: p.readingTime ? String(p.readingTime) : "", date: p.date.slice(0, 10) });
          setSavedSlug(p.slug);
          setSavedStatus(p.status);
        } else if (c[0]) {
          setForm((f) => ({ ...f, category: f.category || c[0].slug }));
        }
      } catch (e) {
        toast((e as Error).message, "error");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const payload = (f: FormState, status: FormState["status"]) => ({ ...f, status, slug: f.slug || slugify(f.title), readingTime: f.readingTime ? Number(f.readingTime) : undefined, date: f.date });

  async function save(status: FormState["status"], f: FormState = form) {
    setSaving(status);
    try {
      const body = payload(f, status);
      const post = id
        ? await api<{ id: string; slug: string; status: string }>(`/api/admin/posts/${id}`, { method: "PUT", json: body })
        : await api<{ id: string; slug: string; status: string }>("/api/admin/posts", { method: "POST", json: body });
      setDirty(false);
      setSavedSlug(post.slug);
      setSavedStatus(post.status);
      setForm((x) => ({ ...x, slug: post.slug, status }));
      setFlash(status);
      window.setTimeout(() => setFlash(null), 2200);
      toast(status === "published" ? "Published — it's live on the website." : "Draft saved.");
      if (!id) router.replace(`/admin/posts/${post.id}`);
      return post;
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setSaving(null);
    }
  }

  async function del() {
    if (!id || !confirm(`Delete "${form.title}"? You will have a few seconds to undo.`)) return;
    // Soft path: leave the editor now, delete after the undo window. Undo returns to this post.
    setDirty(false);
    const back = `/admin/posts/${id}`;
    deleteWithUndo({
      message: `Deleted "${form.title}".`,
      hide: () => router.replace("/admin/posts"),
      restore: () => router.replace(back),
      commit: async () => { await api(`/api/admin/posts/${id}`, { method: "DELETE" }); },
    });
  }

  /** Finds a category by name/slug, creating it if it doesn't exist yet. */
  async function resolveCategory(name: string | undefined, list: Category[]): Promise<[string | undefined, Category[]]> {
    if (!name) return [undefined, list];
    const hit = list.find((c) => c.slug === slugify(name) || c.name.toLowerCase() === name.toLowerCase());
    if (hit) return [hit.slug, list];
    const created = await api<Category>("/api/admin/categories", { method: "POST", json: { name } });
    toast(`Created new category "${created.name}"`);
    const next = [...list, created];
    setCats(next);
    return [created.slug, next];
  }

  async function applyJson(publish: boolean) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonText);
    } catch (e) {
      toast(`Invalid JSON: ${(e as Error).message}`, "error");
      return;
    }
    setJsonBusy(true);
    try {
      const items = Array.isArray(parsed) ? parsed : [parsed];
      if (items.length > 1) {
        if (!publish) throw new Error("This JSON has several posts — use “Import & Publish all”.");
        let list = cats, ok = 0;
        const errors: string[] = [];
        for (const item of items as Record<string, unknown>[]) {
          try {
            const f = jsonToForm(item);
            const [cat, l] = await resolveCategory(f.categoryName, list);
            list = l;
            await api("/api/admin/posts", { method: "POST", json: payload({ ...f, category: cat ?? list[0]?.slug ?? "" }, f.status) });
            ok++;
          } catch (e) {
            errors.push(`${String((item as Record<string, unknown>).title ?? "Untitled")}: ${(e as Error).message}`);
          }
        }
        toast(`Imported ${ok} of ${items.length} posts.`, errors.length ? "error" : "ok");
        if (errors.length) console.warn(errors);
        setJsonOpen(false);
        router.push("/admin/posts");
        return;
      }
      const f = jsonToForm(items[0] as Record<string, unknown>, form);
      const [cat] = await resolveCategory(f.categoryName, cats);
      const next: FormState = { ...f, category: cat ?? form.category };
      delete (next as { categoryName?: string }).categoryName;
      if (!f.slug || f.slug === form.slug) next.slug = form.slug || slugify(f.title);
      setForm(next);
      setSlugTouched(true);
      setDirty(true);
      setJsonOpen(false);
      if (publish) await save(next.status, next);
      else toast("Form filled from JSON — review and publish.");
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setJsonBusy(false);
    }
  }

  const effectiveSlug = form.slug || slugify(form.title) || "your-post-url";
  const words = useMemo(() => form.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length, [form.content]);

  if (loading) {
    return <div className="grid h-[60vh] place-items-center"><Loader2 className="h-8 w-8 animate-spin text-fog" /></div>;
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Title bar */}
      <div className="flex flex-col gap-4 rounded-t-3xl border border-white/[0.07] bg-gradient-to-r from-violet/15 via-ink-2 to-ink-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex items-center gap-3">
          <Link href="/admin/posts" className={btn.icon} aria-label="Back to posts"><ArrowLeft className="h-4 w-4" /></Link>
          <div>
            <h1 className="text-xl font-semibold text-white">{id ? "Edit Post" : "Add New Post"}</h1>
            {savedStatus && (
              <p className="text-xs text-fog">
                {savedStatus === "published" ? <span className="text-emerald-400">● Live</span> : <span className="text-gold">● Draft</span>}
                {dirty && <span className="ml-2 text-fog">· unsaved changes</span>}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setJsonOpen(true)} className={btn.ghost}><Braces className="h-4 w-4" /> Fill JSON Data</button>
          {savedSlug && savedStatus === "published" && (
            <a href={`/blog/${savedSlug}`} target="_blank" className={btn.ghost}><ExternalLink className="h-4 w-4" /> View</a>
          )}
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          save("published");
        }}
        className="grid gap-6 rounded-b-3xl border border-t-0 border-white/[0.07] bg-ink-2/60 p-5 sm:p-7 xl:grid-cols-[1fr_320px]"
      >
        <div className="min-w-0">
          <Row label="URL" hint="Lowercase, words separated by hyphens" htmlFor="slug">
            <div className="flex items-stretch overflow-hidden rounded-xl border border-white/10 focus-within:border-violet/70">
              <span className="hidden items-center bg-white/[0.04] px-3 text-xs text-fog sm:flex">/blog/</span>
              <input
                id="slug"
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", slugify(e.target.value));
                }}
                placeholder={slugify(form.title) || "enter-post-url"}
                className="w-full bg-transparent px-3 py-3 text-sm outline-none"
              />
            </div>
          </Row>
          <Row label="Title (Heading)" hint={<Counter n={form.title.length} ideal={[30, 60]} max={70} />} htmlFor="title">
            <input
              id="title"
              className="field"
              value={form.title}
              required
              onChange={(e) => {
                set("title", e.target.value);
                if (!slugTouched) setForm((f) => ({ ...f, title: e.target.value, slug: slugify(e.target.value) }));
              }}
              placeholder="Enter post title…"
            />
          </Row>
          <Row label="Meta Description" hint={<Counter n={form.description.length} ideal={[120, 160]} max={170} />} htmlFor="desc">
            <textarea id="desc" className="field min-h-[80px] resize-y" value={form.description} required maxLength={320} onChange={(e) => set("description", e.target.value)} placeholder="Enter post description shown on Google…" />
          </Row>
          <Row label="Category & Type" htmlFor="cat">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex gap-2">
                <select id="cat" className="field" value={form.category} required onChange={(e) => set("category", e.target.value)}>
                  <option value="" disabled className="bg-ink">Select category</option>
                  {cats.map((c) => <option key={c.slug} value={c.slug} className="bg-ink">{c.name}</option>)}
                </select>
                <Link href="/admin/categories" className={btn.icon + " h-auto w-12"} title="Manage categories">+</Link>
              </div>
              <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 p-1">
                {(["blog", "article"] as const).map((t) => (
                  <button key={t} type="button" onClick={() => set("type", t)} className={`rounded-lg py-2 text-sm capitalize transition ${form.type === t ? "bg-white text-ink" : "text-fog hover:text-white"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </Row>
          <Row label="Upload Image" hint="Cover & social share image">
            <ImageField value={form.coverImage} onChange={(v) => set("coverImage", v)} />
            <input className="field mt-3" value={form.coverAlt} onChange={(e) => set("coverAlt", e.target.value)} placeholder="Image alt text (describe the image for Google & screen readers)" />
          </Row>
          <Row label="Author name" htmlFor="author">
            <input id="author" className="field sm:max-w-sm" value={form.author} onChange={(e) => set("author", e.target.value)} placeholder="Enter author name…" />
          </Row>
          <Row label="Reading Time" hint="Minutes — leave blank to auto-calculate" htmlFor="rt">
            <input id="rt" inputMode="numeric" className="field sm:max-w-[200px]" value={form.readingTime} onChange={(e) => set("readingTime", e.target.value.replace(/\D/g, ""))} placeholder={`Auto: ${Math.max(1, Math.round(words / 220))} min`} />
          </Row>
          <Row label="Meta Keywords" hint="Press Enter or comma to add">
            <TagInput value={form.keywords} onChange={(v) => set("keywords", v)} placeholder="Enter tags here…" />
          </Row>
          <div className="pt-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-white">Content</span>
              <span className="text-xs text-fog">{words} words</span>
            </div>
            <RichEditor value={form.content} onChange={(v) => set("content", v)} />
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <div className="rounded-2xl border border-white/[0.07] bg-ink p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">Publish</h2>
            <label className="mt-4 block text-xs text-fog" htmlFor="date">Publish date</label>
            <input id="date" type="date" className="field mt-1 [color-scheme:dark]" value={form.date} onChange={(e) => set("date", e.target.value)} />
            <p className="mt-1 text-[11px] text-fog">Future dates stay hidden until that day.</p>
            <label className="mt-4 block text-xs text-fog" htmlFor="project">Related case study</label>
            <select id="project" className="field mt-1" value={form.project} onChange={(e) => set("project", e.target.value)}>
              <option value="" className="bg-ink">None</option>
              {projects.map((p) => <option key={p.slug} value={p.slug} className="bg-ink">{p.name}</option>)}
            </select>
            <div className="mt-5 grid gap-2">
              <button type="submit" className={btn.primary} disabled={!!saving}>
                {saving === "published" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Rocket className="h-4 w-4" />}
                {flash === "published" ? "Published ✓" : savedStatus === "published" ? "Update & publish" : "Publish now"}
              </button>
              <button type="button" onClick={() => save("draft")} className={btn.ghost} disabled={!!saving}>
                {saving === "draft" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                {flash === "draft" ? "Saved ✓" : savedStatus === "published" ? "Unpublish (save as draft)" : "Save draft"}
              </button>
              {id && (
                <button type="button" onClick={del} className={btn.danger + " mt-2"}>
                  <Trash2 className="h-4 w-4" /> Delete post
                </button>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-ink p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">Google preview</h2>
            <div className="mt-4 rounded-xl bg-white p-4 text-left">
              <p className="truncate text-xs text-[#202124]">{SITE_HOST} › blog › {effectiveSlug}</p>
              <p className="mt-1 line-clamp-2 text-[17px] leading-snug text-[#1a0dab]">{form.title || "Your post title"} | Mitravya</p>
              <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#4d5156]">{form.description || "Your meta description appears here. Aim for 120–160 characters that make people want to click."}</p>
            </div>
            <ul className="mt-4 space-y-1.5 text-xs">
              {[
                [form.title.length >= 30 && form.title.length <= 60, "Title 30–60 characters"],
                [form.description.length >= 120 && form.description.length <= 160, "Description 120–160 characters"],
                [!!form.coverImage && !!form.coverAlt, "Cover image with alt text"],
                [/<h2/i.test(form.content), "Uses H2 section headings"],
                [words >= 600, "600+ words of content"],
                [form.keywords.length >= 3, "3+ keywords"],
              ].map(([ok, label]) => (
                <li key={label as string} className={`flex items-center gap-2 ${ok ? "text-emerald-400" : "text-fog"}`}>
                  {ok ? (
                    <Check className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <span aria-hidden className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-current opacity-60" />
                  )}
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </form>

      <Modal open={jsonOpen} onClose={() => setJsonOpen(false)} title="Fill JSON Data" wide>
        <p className="text-sm text-fog">
          Paste a post as JSON to fill the form — or an <strong className="text-white">array</strong> of posts to import many at once. Accepted keys include
          <code className="mx-1 rounded bg-white/10 px-1">url</code><code className="mx-1 rounded bg-white/10 px-1">title</code><code className="mx-1 rounded bg-white/10 px-1">metaDescription</code>
          <code className="mx-1 rounded bg-white/10 px-1">category</code><code className="mx-1 rounded bg-white/10 px-1">keywords</code><code className="mx-1 rounded bg-white/10 px-1">content</code> (HTML) or
          <code className="mx-1 rounded bg-white/10 px-1">markdown</code>, <code className="mx-1 rounded bg-white/10 px-1">image</code> and <code className="mx-1 rounded bg-white/10 px-1">faqs</code>. New categories are created automatically.
        </p>
        <textarea
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          spellCheck={false}
          placeholder={JSON_TEMPLATE}
          className="field mt-4 min-h-[320px] font-mono text-xs leading-relaxed"
        />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={() => setJsonText(JSON_TEMPLATE)} className="text-sm text-cyan hover:underline">Load example template</button>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => applyJson(false)} className={btn.ghost} disabled={jsonBusy || !jsonText.trim()}>
              <Braces className="h-4 w-4" /> Fill form
            </button>
            <button type="button" onClick={() => applyJson(true)} className={btn.green} disabled={jsonBusy || !jsonText.trim()}>
              {jsonBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Fill & Publish {jsonText.trim().startsWith("[") ? "all" : ""}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
