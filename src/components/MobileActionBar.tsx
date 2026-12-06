"use client";

import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === "/book-demo") return null;
  const whatsappUrl = `${site.whatsapp}?text=${encodeURIComponent("Hi, I want to enquire")}`;

  return (
    <nav
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-ink-2/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-18px_50px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:hidden"
    >
      <a
        href={site.phoneHref}
        aria-label="Call Mitravya now"
        className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-violet px-4 text-base font-semibold text-white"
      >
        <Phone className="h-5 w-5" />
        Call Now
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-cyan/35 bg-cyan/[0.08] px-4 text-base font-semibold text-snow"
      >
        <MessageCircle className="h-5 w-5 text-cyan" />
        WhatsApp
      </a>
    </nav>
  );
}
