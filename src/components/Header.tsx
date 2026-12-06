"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Briefcase, ChevronDown, HelpCircle, Library, LifeBuoy, Menu, PenLine, X } from "lucide-react";
import Logo from "./Logo";
import { learnNav, nav } from "@/lib/site";

const icons = { library: Library, pen: PenLine, book: BookOpen, briefcase: Briefcase, help: HelpCircle, life: LifeBuoy };

export type LatestPost = { slug: string; title: string; category: string; cover: [string, string]; coverImage?: string };

const LEARN_PATHS = ["/resources", "/blog", "/articles", "/faq"];

export default function Header({ latest = [] }: { latest?: LatestPost[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [learn, setLearn] = useState(false);
  const [mobileLearn, setMobileLearn] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const learnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
    setLearn(false);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLearn(false);
    const onClick = (e: MouseEvent) => learnRef.current && !learnRef.current.contains(e.target as Node) && setLearn(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
    };
  }, []);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const learnActive = LEARN_PATHS.some(active);
  const openLearn = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setLearn(true);
  };
  const closeLearn = () => {
    closeTimer.current = setTimeout(() => setLearn(false), 140);
  };

  const pill = (
    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
  );
  const linkCls = (on: boolean) => `relative rounded-full px-4 py-2 text-sm transition-colors ${on ? "text-white" : "text-fog hover:text-white"}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`relative mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled || open || learn ? "glass shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]" : "border border-transparent"
        }`}
      >
        <Link href="/" aria-label="Mitravia home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.slice(0, 2).map((n) => (
            <Link key={n.href} href={n.href} className={linkCls(active(n.href))}>
              {active(n.href) && pill}
              {n.label}
            </Link>
          ))}

          <div ref={learnRef} className="relative" onMouseEnter={openLearn} onMouseLeave={closeLearn}>
            <button
              type="button"
              aria-expanded={learn}
              aria-haspopup="true"
              aria-controls="learn-menu"
              onClick={() => setLearn((v) => !v)}
              className={`${linkCls(learnActive || learn)} flex items-center gap-1`}
            >
              {learnActive && pill}
              Learn
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${learn ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {learn && (
                <motion.div
                  id="learn-menu"
                  initial={{ opacity: 0, y: 10, rotateX: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 900, transformOrigin: "top center" }}
                  className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-4"
                >
                  <div className="grid grid-cols-[1.25fr_1fr] gap-2 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b14] p-3 ring-1 ring-violet/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
                    <div className="p-2">
                      <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-violet">Learn</p>
                      <ul>
                        {learnNav.map((l, i) => {
                          const I = icons[l.icon];
                          return (
                            <motion.li key={l.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                              <Link href={l.href} className="group flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.05]">
                                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet/25 to-cyan/10 text-white ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                                  <I className="h-4 w-4" />
                                </span>
                                <span>
                                  <span className="block text-sm font-medium text-white">{l.label}</span>
                                  <span className="block text-xs text-fog">{l.text}</span>
                                </span>
                              </Link>
                            </motion.li>
                          );
                        })}
                      </ul>
                    </div>
                    <div className="flex flex-col gap-2 rounded-2xl bg-white/[0.03] p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-fog">Latest insights</p>
                      {latest.map((p) => (
                        <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl border border-white/[0.06] transition-colors hover:border-white/20">
                          <div className="relative h-20 overflow-hidden" style={{ background: `linear-gradient(120deg, ${p.cover[0]}55, ${p.cover[1]}33), #0b0b14` }}>
                            {p.coverImage && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={p.coverImage} alt="" className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105" />
                            )}
                            <span className="absolute bottom-2 left-3 rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white/90 backdrop-blur">{p.category}</span>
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

          {nav.slice(2).map((n) => (
            <Link key={n.href} href={n.href} className={linkCls(active(n.href))}>
              {active(n.href) && pill}
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/book-demo" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Book a demo <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-h-[80vh] max-w-7xl overflow-y-auto rounded-3xl border border-white/10 bg-[#0b0b14] p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] md:hidden"
          >
            {[...nav.slice(0, 2)].map((n) => (
              <Link key={n.href} href={n.href} className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg text-white hover:bg-white/5">
                {n.label} <ArrowUpRight className="h-4 w-4 text-fog" />
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setMobileLearn((v) => !v)}
              aria-expanded={mobileLearn}
              className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-lg text-white hover:bg-white/5"
            >
              Learn <ChevronDown className={`h-4 w-4 text-fog transition-transform ${mobileLearn ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {mobileLearn && (
                <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-3">
                  {learnNav.map((l) => {
                    const I = icons[l.icon];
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
            {nav.slice(2).map((n) => (
              <Link key={n.href} href={n.href} className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg text-white hover:bg-white/5">
                {n.label} <ArrowUpRight className="h-4 w-4 text-fog" />
              </Link>
            ))}
            <Link href="/book-demo" className="btn-primary mt-2 w-full">
              Book a free demo
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
