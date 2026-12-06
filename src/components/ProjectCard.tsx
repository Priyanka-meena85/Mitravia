import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "./TiltCard";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ p, index, large = false }: { p: Project; index: number; large?: boolean }) {
  return (
    <TiltCard className="rounded-[2rem]" intensity={7}>
      <Link
        href={`/work/${p.slug}`}
        className="ring-gradient flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink-2 transition-colors hover:bg-ink-3"
      >
        <div
          className={`relative overflow-hidden ${large ? "h-72 sm:h-80" : "h-56"}`}
          style={{ transform: "translateZ(30px)" }}
        >
          <ProjectArt p={p} index={index} />
        </div>
        <div className="flex flex-1 flex-col p-7" style={{ transform: "translateZ(20px)" }}>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-fog">
            <span>{p.category}</span>
            {p.flagship && <span className="rounded-full border border-gold/40 px-2 py-0.5 text-gold">Flagship</span>}
          </div>
          <h3 className="mt-3 flex items-start justify-between gap-4 text-2xl font-semibold tracking-tight text-white">
            {p.name}
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-fog transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-fog">{p.summary}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-6">
            {p.stack.slice(0, 4).map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-fog">{s}</li>
            ))}
          </ul>
        </div>
      </Link>
    </TiltCard>
  );
}

/** Generated cover art: layered gradient, grid, orbit and monogram — no image download needed. */
export function ProjectArt({ p, index }: { p: Project; index: number }) {
  const [a, b] = p.hue;
  return (
    <div data-theme="dark" className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 20% 0%, ${a}55, transparent 55%), radial-gradient(90% 90% at 100% 100%, ${b}66, transparent 60%), #0a0a14` }}>
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div
        className="absolute left-1/2 top-1/2 h-[140%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 transition-transform duration-[1.2s] group-hover:rotate-45"
        style={{ boxShadow: `inset 0 0 80px ${a}33` }}
      >
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: a, boxShadow: `0 0 18px ${a}` }} />
      </div>
      <div className="absolute left-1/2 top-1/2 h-[80%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10 transition-transform duration-[1.4s] group-hover:-rotate-90" />
      <div className="absolute inset-0 grid place-items-center">
        <span
          className="font-display text-7xl italic text-white/90 transition-transform duration-700 group-hover:scale-110 sm:text-8xl"
          style={{ textShadow: `0 10px 60px ${b}` }}
        >
          {p.name.charAt(0)}
        </span>
      </div>
      <span className="absolute left-6 top-5 font-mono text-xs text-white/50">{String(index + 1).padStart(2, "0")}</span>
      <span className="absolute bottom-5 right-6 font-mono text-xs text-white/50">{p.year}</span>
    </div>
  );
}
