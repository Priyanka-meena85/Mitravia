import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FilePlus2, FileText, FolderTree, ImageIcon, PenLine, Tags } from "@/components/Icons";
import { getStore } from "@/lib/db";

export const metadata: Metadata = { title: "Dashboard" };

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default async function Dashboard() {
  const store = await getStore();
  const [posts, cats, media] = await Promise.all([store.listPosts(), store.listCategories(), store.listMedia()]);
  const published = posts.filter((p) => p.status === "published");
  const stats = [
    { label: "Published", value: published.length, Icon: FileText, tone: "from-emerald-500/25" },
    { label: "Drafts", value: posts.length - published.length, Icon: PenLine, tone: "from-amber-500/25" },
    { label: "Categories", value: cats.length, Icon: Tags, tone: "from-violet/30" },
    { label: "Images", value: media.length, Icon: ImageIcon, tone: "from-cyan/25" },
  ];
  const catName = (slug: string) => cats.find((c) => c.slug === slug)?.name ?? slug;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-fog">Welcome back</p>
          <h1 className="mt-1 text-3xl font-semibold text-white">Dashboard</h1>
        </div>
        <Link href="/admin/posts/new" className="btn-primary self-start"><FilePlus2 className="h-4 w-4" /> Write a new post</Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, Icon, tone }) => (
          <div key={label} className={`ring-gradient rounded-2xl bg-gradient-to-br ${tone} to-ink-2 p-6`}>
            <Icon className="h-5 w-5 text-white/80" />
            <p className="mt-4 text-4xl font-semibold text-white">{value}</p>
            <p className="text-sm text-fog">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="rounded-2xl border border-white/[0.07] bg-ink-2/60">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
            <h2 className="font-semibold text-white">Recent posts</h2>
            <Link href="/admin/posts" className="text-sm text-cyan hover:underline">View all</Link>
          </div>
          <ul className="divide-y divide-white/[0.05]">
            {posts.slice(0, 6).map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4 px-6 py-4">
                <div className="min-w-0">
                  <Link href={`/admin/posts/${p.id}`} className="block truncate font-medium text-white hover:text-cyan">{p.title}</Link>
                  <p className="mt-0.5 text-xs text-fog">{catName(p.category)} · {p.type} · {fmt(p.date)}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] ${p.status === "published" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
                  {p.status === "published" ? "Live" : "Draft"}
                </span>
              </li>
            ))}
            {posts.length === 0 && <li className="px-6 py-10 text-center text-fog">No posts yet.</li>}
          </ul>
        </section>

        <div className="space-y-4">
          {[
            { href: "/admin/posts/new", label: "Add post", text: "Write or paste JSON", Icon: FilePlus2 },
            { href: "/admin/categories", label: "Add category", text: "Organise your topics", Icon: Tags },
            { href: "/admin/media", label: "Upload images", text: "Covers and inline images", Icon: ImageIcon },
          ].map(({ href, label, text, Icon }) => (
            <Link key={href} href={href} className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-ink-2/60 p-5 transition hover:border-white/20">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.05] ring-1 ring-white/10"><Icon className="h-5 w-5" /></span>
              <span className="flex-1">
                <span className="block font-medium text-white">{label}</span>
                <span className="text-xs text-fog">{text}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-fog transition group-hover:text-white" />
            </Link>
          ))}
          <a href="/sitemap.xml" target="_blank" className="flex items-center gap-3 rounded-2xl border border-dashed border-white/10 p-5 text-sm text-fog hover:text-white">
            <FolderTree className="h-4 w-4" /> Sitemap updates automatically when you publish
          </a>
        </div>
      </div>
    </div>
  );
}
