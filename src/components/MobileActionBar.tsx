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
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-ink-2/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-18px_50px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:hidden"
    >
      <a
        href={site.gmailHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email Mitravya via Gmail"
        className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-cyan/35 bg-cyan/[0.08] px-4 text-base font-semibold text-snow"
      >
        <Mail className="h-5 w-5 text-cyan" />
        Email Us
      </a>
      <Link
        href="/book-demo"
        aria-label="Book a free demo"
        className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-violet px-4 text-base font-semibold text-white"
      >
        <CalendarCheck className="h-5 w-5" />
        Book Demo
      </Link>
    </nav>
  );
}
