"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Mail, MessageCircle, Phone } from "@/components/Icons";
import { contactLinks, site } from "@/lib/site";

const base = "flex min-h-14 min-w-0 items-center justify-center gap-2 rounded-2xl px-3 text-base font-semibold";

/** Sticky thumb-zone bar (mobile only): Call Now + WhatsApp when a number is configured, else Email + Book Demo. */
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === "/book-demo") return null;
  const { telHref, whatsappHref } = contactLinks;

  return (
    <nav
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 grid w-full max-w-full grid-cols-2 gap-2 border-t border-white/10 bg-ink-2/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[var(--bar-shadow)] sm:hidden"
    >
      {telHref && whatsappHref ? (
        <>
          <a href={telHref} className={`${base} bg-[#5b3fd6] text-[#ffffff]`}>
            <Phone className="h-5 w-5 shrink-0" />
            Call Now
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`${base} bg-[#157a3c] text-[#ffffff]`}
          >
            <MessageCircle className="h-5 w-5 shrink-0" />
            WhatsApp
          </a>
        </>
      ) : (
        <>
          <a href={site.gmailHref} target="_blank" rel="noopener noreferrer" aria-label="Email Mitravya via Gmail" className={`${base} border border-white/15 bg-white/[0.04] text-snow`}>
            <Mail className="h-5 w-5 shrink-0 text-violet" />
            Email Us
          </a>
          <Link href="/book-demo" aria-label="Book a free demo" className={`${base} bg-violet text-white`}>
            <CalendarCheck className="h-5 w-5 shrink-0" />
            Book Demo
          </Link>
        </>
      )}
    </nav>
  );
}
