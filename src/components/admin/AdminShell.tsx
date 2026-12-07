"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { BarChart3, ExternalLink, FilePlus2, FileText, FolderTree, ImageIcon, LogOut, Menu, Tags, X } from "@/components/Icons";
import Logo from "../Logo";
import { Toaster } from "./ui";

const links = [
  { href: "/admin", label: "Dashboard", Icon: BarChart3 },
  { href: "/admin/posts", label: "All Posts", Icon: FileText },
  { href: "/admin/posts/new", label: "Add Post", Icon: FilePlus2 },
  { href: "/admin/categories", label: "Categories", Icon: Tags },
  { href: "/admin/media", label: "Media Library", Icon: ImageIcon },
];

export default function AdminShell({ children, storage }: { children: React.ReactNode; storage: "mongodb" | "local" }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : href === "/admin/posts" ? pathname === "/admin/posts" || /^\/admin\/posts\/(?!new)/.test(pathname) : pathname.startsWith(href);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  const nav = (
    <nav className="flex flex-col gap-1 p-3" aria-label="Admin">
      <p className="px-3 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-fog/70">Content</p>
      {links.map(({ href, label, Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={() => setOpen(false)}
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
            isActive(href) ? "bg-gradient-to-r from-violet/25 to-transparent text-white ring-1 ring-violet/30" : "text-fog hover:bg-white/[0.04] hover:text-white"
          }`}
        >
          <Icon className="h-4 w-4" /> {label}
        </Link>
      ))}
      <p className="px-3 pb-2 pt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-fog/70">Site</p>
      <a href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-fog hover:bg-white/[0.04] hover:text-white">
        <ExternalLink className="h-4 w-4" /> Visit website
      </a>
      <a href="/blog" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-fog hover:bg-white/[0.04] hover:text-white">
        <FolderTree className="h-4 w-4" /> View blog
      </a>
      <div className="mx-3 mt-6 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 text-xs text-fog">
        Storage:{" "}
        <span className={storage === "mongodb" ? "text-emerald-300" : "text-gold"}>{storage === "mongodb" ? "MongoDB" : "Local files"}</span>
        {storage === "local" && <p className="mt-1 leading-relaxed opacity-80">Set MONGODB_URI before deploying to Vercel.</p>}
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#07070d] text-snow">
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#07070d]/85 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu className="h-4 w-4" />
            </button>
            <Link href="/admin" className="flex items-center gap-3">
              <Logo />
              <span className="hidden rounded-full border border-violet/30 bg-violet/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-violet sm:inline">Admin Panel</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin/posts/new" className="hidden items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-semibold text-ink sm:inline-flex">
              <FilePlus2 className="h-4 w-4" /> New post
            </Link>
            <span className="hidden items-center gap-2 pl-2 text-sm text-fog md:flex">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan font-display text-sm italic text-white">A</span> Admin
            </span>
            <button onClick={logout} className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm text-fog hover:bg-white/5 hover:text-white">
              <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-white/[0.07] lg:block">{nav}</aside>
        {open && (
          <div className="fixed inset-0 z-50 bg-black/60 lg:hidden" onClick={() => setOpen(false)}>
            <aside className="h-full w-72 border-r border-white/10 bg-ink-2" onClick={(e) => e.stopPropagation()}>
              <div className="flex h-16 items-center justify-between border-b border-white/[0.07] px-4">
                <Logo />
                <button onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
              </div>
              {nav}
            </aside>
          </div>
        )}
        <main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
      </div>
      <Toaster />
    </div>
  );
}
