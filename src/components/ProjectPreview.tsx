"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Globe, RotateCw } from "@/components/Icons";
import { ProjectArt } from "./ProjectArt";
import { ProjectIcon } from "./MenuIcons";
import WorkflowTreeAnimation from "./WorkflowTreeAnimation";
import { site } from "@/lib/site";
import type { Project } from "@/lib/projects";

const DESKTOP_W = 1280;

function hostOf(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).host;
  } catch {
    return null;
  }
}

export default function ProjectPreview({
  project,
  index,
  interactive = false,
}: {
  project: Project;
  index: number;
  interactive?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(interactive);
  const [loaded, setLoaded] = useState(false);
  const [showArt, setShowArt] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [scale, setScale] = useState(0.45);

  const canEmbed = Boolean(project.live && project.embeddable);
  const hasWorkflow = project.preview === "workflow";
  const hasScreenshot = Boolean(project.screenshot);
  const host = hostOf(project.live);

  useEffect(() => {
    if (interactive || !canEmbed || !wrapRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: "240px" }
    );
    obs.observe(wrapRef.current);
    return () => obs.disconnect();
  }, [interactive, canEmbed]);

  useEffect(() => {
    if (interactive || !canEmbed || !wrapRef.current) return;
    const el = wrapRef.current;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / DESKTOP_W);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [interactive, canEmbed]);

  return (
    <div data-theme="dark" className="relative flex h-full w-full flex-col overflow-hidden bg-[#090912]">
      {/* Browser chrome */}
      <div className="relative z-20 flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#0d0d19]/95 px-3.5 py-2.5 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-white/10 text-white">
            <ProjectIcon name={project.icon} className="h-3.5 w-3.5" />
          </span>
          <span className="flex min-w-0 items-center gap-1.5 truncate rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-white/80">
            <Globe className="h-3 w-3 shrink-0 text-cyan" />
            <span className="truncate">{host ?? `${hostOf(site.url) ?? "mitravya"}/work/${project.slug}`}</span>
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {canEmbed ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live embed
            </span>
          ) : hasWorkflow ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/40 bg-violet/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-violet">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              Live workflow
            </span>
          ) : hasScreenshot ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              Live snapshot
            </span>
          ) : (
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-fog">
              {project.live ? "External app" : "Pipeline"}
            </span>
          )}

          {interactive && canEmbed && (
            <>
              <button
                type="button"
                onClick={() => setShowArt((v) => !v)}
                className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/80 transition hover:border-white/25 hover:text-white"
              >
                {showArt ? "Show live" : "Screenshot"}
              </button>
              {!showArt && (
                <button
                  type="button"
                  onClick={() => {
                    setLoaded(false);
                    setReloadKey((k) => k + 1);
                  }}
                  aria-label="Reload live preview"
                  className="grid h-7 w-7 place-items-center rounded-full border border-white/10 text-white/80 transition hover:border-white/25 hover:text-white"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                </button>
              )}
            </>
          )}

          {interactive && project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-white/20"
            >
              Open <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {/* Preview body */}
      <div ref={wrapRef} className="relative flex-1 overflow-hidden">
        {hasWorkflow ? (
          <WorkflowTreeAnimation interactive={interactive} />
        ) : hasScreenshot && project.screenshot ? (
          <div className="relative h-full w-full overflow-hidden bg-[#0a0a14]">
            <Image
              src={project.screenshot}
              alt={`${project.name} live web application screenshot`}
              fill
              sizes={interactive ? "(max-width: 1024px) 100vw, 1200px" : "(max-width: 768px) 100vw, 600px"}
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink-2/70 to-transparent" />
          </div>
        ) : (
          <ProjectArt p={project} index={index} />
        )}

        {canEmbed && inView && !showArt && (
          interactive ? (
            <iframe
              key={reloadKey}
              src={project.live}
              title={`${project.name} live preview`}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              referrerPolicy="strict-origin-when-cross-origin"
              className={`absolute inset-0 z-10 h-full w-full border-0 bg-white transition-opacity duration-500 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          ) : (
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 z-10 overflow-hidden transition-opacity duration-500 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            >
              <iframe
                src={project.live}
                title={`${project.name} thumbnail preview`}
                tabIndex={-1}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                referrerPolicy="strict-origin-when-cross-origin"
                className="origin-top-left border-0 bg-white"
                style={{
                  width: `${DESKTOP_W}px`,
                  height: `${Math.ceil(360 / Math.max(scale, 0.2))}px`,
                  transform: `scale(${scale})`,
                }}
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-2/90 via-ink-2/30 to-transparent" />
            </div>
          )
        )}

        {interactive && project.live && !canEmbed && (
          <div className="absolute inset-x-4 bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-ink/85 px-4 py-3 backdrop-blur-xl">
            <p className="text-xs text-fog">
              Viewing live snapshot of <strong className="font-medium text-white">{host}</strong> — open the interactive app in a new tab.
            </p>
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2 !text-xs">
              Launch live app <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
