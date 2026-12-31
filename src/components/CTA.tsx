import Link from "next/link";
import { ArrowUpRight, CalendarCheck } from "@/components/Icons";
import Reveal from "./Reveal";

export default function CTA({
  title = "Have a project in mind?",
  text = "Book a free 30-minute demo. We'll walk through working demos and client products, understand your goals and send a scoped proposal within 48 hours.",
}: { title?: string; text?: string }) {
  return (
    <section className="container-x mt-32">
      <Reveal>
        <div className="ring-gradient relative overflow-hidden rounded-[2.5rem] bg-ink-2 px-6 py-16 text-center sm:px-16 sm:py-24">
          <div aria-hidden className="absolute inset-0 grid-bg opacity-60" />
          <div aria-hidden className="absolute -left-20 -top-24 h-80 w-80 rounded-full bg-violet/30 blur-[110px]" />
          <div aria-hidden className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-cyan/20 blur-[110px]" />
          <div aria-hidden className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05] animate-spin-slow">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-gold shadow-[0_0_20px_#e9c46a]" />
          </div>
          <div className="relative">
            <span className="eyebrow"><CalendarCheck className="h-3.5 w-3.5" /> Free discovery call</span>
            <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              {title.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="font-display font-normal italic text-gradient">{title.split(" ").slice(-1)}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-fog">{text}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/book-demo" className="btn-primary">Book your demo <ArrowUpRight className="h-4 w-4" /></Link>
              <Link href="/contact" className="btn-ghost">Send a message</Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
