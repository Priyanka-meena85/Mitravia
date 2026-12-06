import { ProjectIcon } from "./MenuIcons";
import type { Project } from "@/lib/projects";

/** Generated cover art with project icon, orbit rings, and key metric — used as card cover and embed backdrop. */
export function ProjectArt({ p, index }: { p: Project; index: number }) {
  const [a, b] = p.hue;
  return (
    <div
      data-theme="dark"
      className="absolute inset-0"
      style={{
        background: `radial-gradient(120% 90% at 20% 0%, ${a}55, transparent 55%), radial-gradient(90% 90% at 100% 100%, ${b}66, transparent 60%), #0a0a14`,
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-70" />
      <div
        className="absolute left-1/2 top-1/2 aspect-square h-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 transition-transform duration-[1.2s] group-hover:rotate-45"
        style={{ boxShadow: `inset 0 0 80px ${a}33` }}
      >
        <span
          className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: a, boxShadow: `0 0 18px ${a}` }}
        />
      </div>
      <div className="absolute left-1/2 top-1/2 aspect-square h-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10 transition-transform duration-[1.4s] group-hover:-rotate-90" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span
          className="grid h-20 w-20 place-items-center rounded-3xl border border-white/15 bg-ink/70 text-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md transition-transform duration-700 group-hover:scale-110 sm:h-24 sm:w-24"
          style={{ boxShadow: `0 12px 45px -10px ${a}88, inset 0 1px 0 rgba(255,255,255,0.2)` }}
        >
          <ProjectIcon name={p.icon} className="h-9 w-9 sm:h-11 sm:w-11" />
        </span>
        {p.metrics[0] && (
          <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
            <strong className="text-white">{p.metrics[0].value}</strong>{" "}
            <span className="text-white/70">{p.metrics[0].label}</span>
          </span>
        )}
      </div>

      <span className="absolute left-5 top-4 font-mono text-xs text-white/75">{String(index + 1).padStart(2, "0")}</span>
      <span className="absolute bottom-4 right-5 font-mono text-xs text-white/75">{p.year}</span>
    </div>
  );
}
