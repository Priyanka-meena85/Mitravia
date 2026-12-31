import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "@/components/Icons";
import TiltCard from "./TiltCard";
import ProjectPreview from "./ProjectPreview";
import ErrorBoundary from "./ErrorBoundary";
import { ProjectArt } from "./ProjectArt";
import type { Project } from "@/lib/projects";

export { ProjectArt };

export default function ProjectCard({ p, index, large = false }: { p: Project; index: number; large?: boolean }) {
  return (
    <TiltCard className="rounded-[2rem]" intensity={7}>
      <article className={`ring-gradient group flex h-full flex-col overflow-hidden rounded-[2rem] card-surface ${p.kind === "client" ? "ring-1 ring-gold/40 shadow-[0_0_0_1px_rgba(233,196,106,0.25),0_24px_60px_-30px_rgba(233,196,106,0.35)]" : ""}`}>
        <Link
          href={`/work/${p.slug}`}
          aria-hidden="true"
          tabIndex={-1}
          className={`relative block overflow-hidden ${large ? "h-72 sm:h-80" : "h-56"}`}
          style={{ transform: "translateZ(30px)" }}
        >
          <ErrorBoundary label="The preview"><ProjectPreview project={p} index={index} /></ErrorBoundary>
        </Link>

        <div className="flex flex-1 flex-col p-7" style={{ transform: "translateZ(20px)" }}>
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-fog">
            <span>{p.category}</span>
            {p.kind === "client" ? (
              <span className="rounded-full border border-gold/60 bg-gold/15 px-2.5 py-0.5 font-semibold text-gold">Client product</span>
            ) : (
              <span className="rounded-full border border-cyan/40 px-2 py-0.5 text-cyan">Demo</span>
            )}
            {p.flagship && <span className="rounded-full border border-gold/40 px-2 py-0.5 text-gold">Flagship</span>}
          </div>

          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
            <Link href={`/work/${p.slug}`} className="flex items-start justify-between gap-4 hover:text-cyan transition-colors">
              <span>{p.name}</span>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-fog transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-fog">{p.summary}</p>

          {large && p.metrics.length > 0 && (
            <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3">
              {p.metrics.slice(0, 3).map((m) => (
                <div key={m.label} className="min-w-0">
                  <p className="text-base font-semibold text-white">{m.value}</p>
                  <p className="truncate text-[11px] text-fog">{m.label}</p>
                </div>
              ))}
            </div>
          )}

          <ul className="mt-5 flex flex-wrap gap-2">
            {p.stack.slice(0, 4).map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-fog">{s}</li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5 text-xs font-medium">
            <Link href={`/work/${p.slug}`} className="inline-flex items-center gap-1.5 text-white hover:text-cyan">
              Read case study <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            {p.live ? (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-fog transition hover:border-cyan/40 hover:text-white"
              >
                Live app <ExternalLink className="h-3 w-3" />
              </a>
            ) : p.github ? (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-fog transition hover:border-violet/40 hover:text-white"
              >
                Source repo <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
