"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Mail } from "@/components/Icons";
import { site } from "@/lib/site";

export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === "/book-demo") return null;

  return (
    <nav
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 grid w-full max-w-full grid-cols-2 gap-2 border-t border-white/10 bg-ink-2/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[var(--bar-shadow)] backdrop-blur-xl sm:hidden"
    >
      <a
        href={site.gmailHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email Mitravya via Gmail"
        className="flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-3 text-[15px] font-semibold text-snow"
      >
        <Mail className="h-5 w-5 shrink-0 text-violet" />
        Email Us
      </a>
      <Link
        href="/book-demo"
        aria-label="Book a free demo"
        className="flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-2xl bg-violet px-3 text-[15px] font-semibold text-white"
      >
        <CalendarCheck className="h-5 w-5 shrink-0" />
        Book Demo
      </Link>
    </nav>
  );
}
