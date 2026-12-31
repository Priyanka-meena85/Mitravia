"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Briefcase, ChevronDown, HelpCircle, Library, LifeBuoy, Menu, PenLine, Sparkles, X } from "@/components/Icons";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { IconTile, IntegrationIcon, ProjectIcon, SolutionIcon } from "./MenuIcons";
import { learnNav, nav } from "@/lib/site";
import { solutions } from "@/lib/solutions";
import { integrationGroups } from "@/lib/integrations";
import { services } from "@/lib/services";
import { clientProjects, groupedProjects } from "@/lib/projects";

/** Menu order: flagships first, then everything else in category-priority order. */
const orderedProjects = groupedProjects.flatMap((g) => g.projects);
const flagshipProjects = orderedProjects.filter((p) => p.flagship);
const otherProjects = orderedProjects.filter((p) => !p.flagship);

const learnIcons = { library: Library, pen: PenLine, book: BookOpen, briefcase: Briefcase, help: HelpCircle, life: LifeBuoy };

export type LatestPost = { slug: string; title: string; category: string; cover: [string, string]; coverImage?: string };
type MenuId = "solutions" | "integrations" | "projects" | "learn";

const PATHS: Record<MenuId, string[]> = {
  solutions: ["/solutions", "/services", "/custom-web-development"],
  integrations: ["/integrations"],
  projects: ["/work"],
  learn: ["/resources", "/blog", "/articles", "/faq"],
};

const panelCls = "rounded-3xl border border-white/10 bg-ink-2 p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-violet/10";
const eyebrow = "px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-violet";

function CustomPromo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/custom-web-development"
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-violet/30 bg-gradient-to-br from-violet/20 via-iris/10 to-cyan/10 p-5 transition hover:border-violet/60"
    >
      <span aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet/30 blur-3xl" />
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
        <Sparkles className="h-5 w-5 text-white" />
      </span>
      <p className="hand relative mt-4 text-2xl leading-none text-gold">Not on the list?</p>
      <p className="relative mt-2 text-sm font-semibold text-white">We build custom, too.</p>
      <p className="relative mt-1.5 text-xs leading-relaxed text-fog">
        {compact ? "Tell us your idea — we’ll design and build it." : "Any web idea, any industry. Tell us the problem and we’ll design, build and launch it for you."}
      </p>
      <span className="relative mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-white">
        Share your idea <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export default function Header({ latest = [] }: { latest?: LatestPost[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [mobileGroup, setMobileGroup] = useState<MenuId | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    const onClick = (e: MouseEvent) => bar.current && !bar.current.contains(e.target as Node) && setMenu(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
    };
  }, []);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const groupActive = (id: MenuId) => PATHS[id].some(active);
  const show = (id: MenuId) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(id);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMenu(null), 160);
  };

  const pill = (
    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
  );
  const linkCls = (on: boolean) => `relative whitespace-nowrap rounded-full px-2 py-2 text-[13px] transition-colors xl:px-3.5 xl:text-sm ${on ? "text-white" : "text-fog hover:text-white"}`;

  const trigger = (id: MenuId, label: string) => (
    <button
      type="button"
      aria-expanded={menu === id}
      aria-haspopup="true"
      aria-controls={`menu-${id}`}
      onMouseEnter={() => show(id)}
      onFocus={() => show(id)}
      onClick={() => (menu === id ? setMenu(null) : show(id))}
      className={`${linkCls(groupActive(id) || menu === id)} flex items-center gap-1`}
    >
      {groupActive(id) && pill}
      {label}
      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${menu === id ? "rotate-180" : ""}`} />
    </button>
  );

  const panelMotion = {
    initial: { opacity: 0, y: 10, scale: 0.985 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 8, scale: 0.985 },
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] as const },
  };

  const mobileLink = "flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg text-white hover:bg-white/5";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        ref={bar}
        onMouseLeave={scheduleClose}
        className={`relative mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          menu || open
            ? "nav-glass !bg-ink-2"
            : scrolled
            ? "nav-glass"
            : "border border-white/[0.06] bg-ink/80 backdrop-blur-md"
        }`}
      >
        <Link href="/" aria-label="Mitravya home" className="shrink-0">
          <Logo size="md" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {trigger("solutions", "Solutions")}
          {trigger("integrations", "Integrations")}
          {trigger("projects", "Projects")}
          {trigger("learn", "Learn")}
          {nav.filter((n) => ["/about", "/contact"].includes(n.href)).map((n) => (
            <Link key={n.href} href={n.href} onMouseEnter={() => setMenu(null)} className={linkCls(active(n.href))}>
              {active(n.href) && pill}
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/book-demo" className="btn-primary hidden shrink-0 whitespace-nowrap !px-5 !py-2.5 sm:inline-flex">
            Book a demo <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* ---------- Desktop mega menus ---------- */}
        <AnimatePresence>
          {menu === "solutions" && (
            <motion.div key="solutions" id="menu-solutions" {...panelMotion} className="absolute inset-x-0 top-full hidden pt-3 lg:block">
              <div className={`${panelCls} grid grid-cols-12 gap-3`}>
                <div className="col-span-6 p-2">
                  <p className={eyebrow}>By industry</p>
                  <ul className="grid grid-cols-2">
                    {solutions.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/solutions/${s.slug}`} className="group flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.05]">
                          <IconTile><SolutionIcon name={s.icon} /></IconTile>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium text-white">{s.name}</span>
                            <span className="line-clamp-2 text-xs leading-snug text-fog">{s.short}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-span-3 border-l border-white/[0.07] p-2 pl-4">
                  <p className={eyebrow}>What we do</p>
                  <ul>
                    {services.map((s) => (
                      <li key={s.id}>
                        <Link href={`/services#${s.id}`} className="block rounded-xl px-3 py-2 text-sm text-white/90 transition-colors hover:bg-white/[0.05] hover:text-white">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href="/solutions" className="mt-1 flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium text-cyan hover:text-white">
                        All solutions <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="col-span-3 p-1"><CustomPromo /></div>
              </div>
            </motion.div>
          )}

          {menu === "integrations" && (
            <motion.div key="integrations" id="menu-integrations" {...panelMotion} className="absolute inset-x-0 top-full hidden pt-3 lg:block">
              <div className={`${panelCls} grid grid-cols-12 gap-3`}>
                <div className="col-span-9 p-2">
                  <p className={eyebrow}>Integrations we’ve built</p>
                  <ul className="grid grid-cols-3">
                    {integrationGroups.map((g) => (
                      <li key={g.id}>
                        <Link href={`/integrations#${g.id}`} className="group flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.05]">
                          <IconTile><IntegrationIcon name={g.icon} /></IconTile>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium text-white">{g.name}</span>
                            <span className="line-clamp-2 text-xs leading-snug text-fog">{g.short}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-span-3 flex flex-col gap-3 p-1">
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5">
                    <p className="text-sm font-semibold text-white">Connect anything with an API</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-fog">CRM, ERP, accounting, payments, messaging — if it has an API, we can wire it in.</p>
                    <Link href="/integrations" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan hover:text-white">
                      Integrations overview <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="flex-1"><CustomPromo compact /></div>
                </div>
              </div>
            </motion.div>
          )}

          {menu === "projects" && (
            <motion.div key="projects" id="menu-projects" {...panelMotion} className="absolute inset-x-0 top-full hidden pt-3 lg:block">
              <div className={`${panelCls} grid max-h-[calc(100vh-6rem)] grid-cols-12 gap-3 overflow-y-auto overscroll-contain`}>
                <div className="col-span-9 p-2">
                  <p className={eyebrow}>Client products · in production</p>
                  <ul className="grid grid-cols-3 gap-2 px-1">
                    {clientProjects.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/work/${p.slug}`} className="group flex items-center gap-3 rounded-2xl border border-gold/50 bg-gradient-to-br from-gold/15 via-transparent to-violet/10 p-2.5 transition hover:border-gold">
                          <span className="relative block h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-white/10">
                            {p.screenshot && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={p.screenshot} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold text-white">{p.name}</span>
                            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">Client product</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className={`${eyebrow} mt-2`}>Flagship demos</p>
                  <ul className="grid grid-cols-4 gap-2 px-1">
                    {flagshipProjects.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/work/${p.slug}`}
                          className="group relative flex h-full flex-col gap-2 overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-violet/15 via-transparent to-gold/10 p-3.5 transition hover:border-gold/60 hover:from-violet/25"
                        >
                          <span className="relative block h-16 overflow-hidden rounded-xl border border-white/10" style={{ background: `linear-gradient(135deg, ${p.hue[0]}55, ${p.hue[1]}33), var(--color-ink-3)` }}>
                            {p.screenshot ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={p.screenshot} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                            ) : (
                              <span className="grid h-full w-full place-items-center text-white/90"><ProjectIcon name={p.icon} className="h-8 w-8" /></span>
                            )}
                            <span className="absolute right-2 top-2 rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] backdrop-blur" style={{ background: "rgba(10,10,20,0.72)", color: "#e9c46a" }}>Flagship</span>
                          </span>
                          <span className="block text-sm font-semibold leading-tight text-white">{p.name}</span>
                          <span className="-mt-1 block text-[10px] font-medium uppercase tracking-[0.16em] text-cyan">{p.category}</span>
                          <span className="line-clamp-2 text-[11px] leading-snug text-fog">{p.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className={`${eyebrow} mt-2`}>More demo projects</p>
                  <ul className="grid grid-cols-3 xl:grid-cols-4">
                    {otherProjects.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/work/${p.slug}`} className="group flex items-start gap-2.5 rounded-2xl px-2 py-1.5 transition-colors hover:bg-white/[0.05]">
                          <IconTile size="h-8 w-8"><ProjectIcon name={p.icon} className="h-4 w-4" /></IconTile>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium text-white">{p.name}</span>
                            <span className="line-clamp-1 text-xs leading-snug text-fog">{p.summary}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-span-3 flex flex-col gap-3 p-1">
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5">
                    <p className="text-sm font-semibold text-white">Real clients, live demos</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-fog">Client products are used by real businesses. Demos show what we can build for you.</p>
                    <Link href="/work" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan hover:text-white">
                      All projects <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="flex-1"><CustomPromo compact /></div>
                </div>
              </div>
            </motion.div>
          )}

          {menu === "learn" && (
            <motion.div key="learn" id="menu-learn" {...panelMotion} className="absolute inset-x-0 top-full hidden justify-center pt-3 lg:flex">
              <div className={`${panelCls} grid w-[680px] grid-cols-[1.25fr_1fr] gap-2`}>
                <div className="p-2">
                  <p className={eyebrow}>Learn</p>
                  <ul>
                    {learnNav.map((l) => {
                      const I = learnIcons[l.icon];
                      return (
                        <li key={l.label}>
                          <Link href={l.href} className="group flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.05]">
                            <IconTile><I className="h-4 w-4" /></IconTile>
                            <span>
                              <span className="block text-sm font-medium text-white">{l.label}</span>
                              <span className="block text-xs text-fog">{l.text}</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className="flex flex-col gap-2 rounded-2xl bg-white/[0.03] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-fog">Latest insights</p>
                  {latest.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl border border-white/[0.06] transition-colors hover:border-white/20">
                      <div className="relative h-20 overflow-hidden" style={{ background: `linear-gradient(120deg, ${p.cover[0]}55, ${p.cover[1]}33), var(--color-ink-2)` }}>
                        {p.coverImage && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.coverImage} alt={p.title} loading="lazy" decoding="async" className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105" />
                        )}
                        <span className="absolute bottom-2 left-3 rounded-full bg-black/45 px-2 py-0.5 text-[10px] text-white/90 backdrop-blur" data-theme="dark">{p.category}</span>
                      </div>
                      <p className="line-clamp-2 p-3 text-xs font-medium leading-snug text-white/90">{p.title}</p>
                    </Link>
                  ))}
                  <Link href="/blog" className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-medium text-cyan hover:text-white">
                    View all insights <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ---------- Mobile menu ---------- */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-h-[80vh] max-w-7xl overflow-y-auto rounded-3xl border border-white/10 bg-ink-2 p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] lg:hidden"
          >
            {(
              [
                ["solutions", "Solutions"],
                ["integrations", "Integrations"],
              ] as const
            ).map(([id, label]) => (
              <div key={id}>
                <button
                  type="button"
                  onClick={() => setMobileGroup((g) => (g === id ? null : id))}
                  aria-expanded={mobileGroup === id}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-lg text-white hover:bg-white/5"
                >
                  {label} <ChevronDown className={`h-4 w-4 text-fog transition-transform ${mobileGroup === id ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {mobileGroup === id && (
                    <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-3">
                      {id === "solutions"
                        ? solutions.map((s) => (
                            <li key={s.slug}>
                              <Link href={`/solutions/${s.slug}`} className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-white/90 hover:bg-white/5">
                                <SolutionIcon name={s.icon} className="h-4 w-4 text-violet" /> {s.name}
                              </Link>
                            </li>
                          ))
                        : integrationGroups.map((g) => (
                            <li key={g.id}>
                              <Link href={`/integrations#${g.id}`} className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-white/90 hover:bg-white/5">
                                <IntegrationIcon name={g.icon} className="h-4 w-4 text-violet" /> {g.name}
                              </Link>
                            </li>
                          ))}
                      <li>
                        <Link href="/custom-web-development" className="flex items-center gap-3 rounded-2xl px-4 py-2.5 font-medium text-gold hover:bg-white/5">
                          <Sparkles className="h-4 w-4" /> Custom web development
                        </Link>
                      </li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <div>
              <button
                type="button"
                onClick={() => setMobileGroup((g) => (g === "projects" ? null : "projects"))}
                aria-expanded={mobileGroup === "projects"}
                className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-lg text-white hover:bg-white/5"
              >
                Projects <ChevronDown className={`h-4 w-4 text-fog transition-transform ${mobileGroup === "projects" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {mobileGroup === "projects" && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-3">
                    <div className="py-1">
                      <Link href="/work#client-products" className="flex items-center gap-3 rounded-2xl px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold hover:bg-white/5">
                        <Sparkles className="h-4 w-4" /> Client products
                      </Link>
                      <ul className="pl-11">
                        {clientProjects.map((p) => (
                          <li key={p.slug}>
                            <Link href={`/work/${p.slug}`} className="block rounded-xl px-3 py-2 text-base font-medium text-white hover:bg-white/5">{p.name}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {groupedProjects.map((g) => (
                      <div key={g.id} className="py-1">
                        <Link href={`/work#${g.id}`} className="flex items-center gap-3 rounded-2xl px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet hover:bg-white/5">
                          <ProjectIcon name={g.icon} className="h-4 w-4" /> {g.label}
                        </Link>
                        <ul className="pl-11">
                          {g.projects.map((p) => (
                            <li key={p.slug}>
                              <Link href={`/work/${p.slug}`} className="block rounded-xl px-3 py-2 text-base text-white/90 hover:bg-white/5">{p.name}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href="/work" className="flex items-center gap-3 rounded-2xl px-4 py-2.5 font-medium text-cyan hover:bg-white/5">All projects <ArrowUpRight className="h-4 w-4" /></Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div>
              <button
                type="button"
                onClick={() => setMobileGroup((g) => (g === "learn" ? null : "learn"))}
                aria-expanded={mobileGroup === "learn"}
                className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-lg text-white hover:bg-white/5"
              >
                Learn <ChevronDown className={`h-4 w-4 text-fog transition-transform ${mobileGroup === "learn" ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {mobileGroup === "learn" && (
                  <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-3">
                    {learnNav.map((l) => {
                      const I = learnIcons[l.icon];
                      return (
                        <li key={l.label}>
                          <Link href={l.href} className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-white/90 hover:bg-white/5">
                            <I className="h-4 w-4 text-violet" /> {l.label}
                          </Link>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
            <Link href="/about" className={mobileLink}>About <ArrowUpRight className="h-4 w-4 text-fog" /></Link>
            <Link href="/contact" className={mobileLink}>Contact <ArrowUpRight className="h-4 w-4 text-fog" /></Link>
            <Link href="/book-demo" className="btn-primary mt-2 w-full">Book a free demo</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
