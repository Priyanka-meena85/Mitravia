import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "./TiltCard";
import ProjectPreview from "./ProjectPreview";
import { ProjectArt } from "./ProjectArt";
import type { Project } from "@/lib/projects";

export { ProjectArt };

export default function ProjectCard({ p, index, large = false }: { p: Project; index: number; large?: boolean }) {
  return (
    <TiltCard className="rounded-[2rem]" intensity={7}>
      <Link
        href={`/work/${p.slug}`}
        className="ring-gradient group flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink-2 transition-colors hover:bg-ink-3"
      >
        <div
          className={`relative overflow-hidden ${large ? "h-72 sm:h-80" : "h-56"}`}
          style={{ transform: "translateZ(30px)" }}
        >
          <ProjectPreview project={p} index={index} />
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
