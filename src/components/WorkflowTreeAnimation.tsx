"use client";

import { useEffect, useState } from "react";
import { m as motion, useReducedMotion } from "framer-motion";
import { Braces, CheckCircle2, Cpu, Database, FileCode2, Globe, Pause, Play, RotateCw, ShieldCheck, Sparkles } from "@/components/Icons";

type NodeId = "json" | "worker" | "pages" | "schema" | "sitemap" | "qa" | "publish";

type WorkflowNode = {
  id: NodeId;
  stage: number;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  accent: string;
  payload: string;
  Icon: typeof Database;
};

const NODES: WorkflowNode[] = [
  {
    id: "json",
    stage: 0,
    x: 28,
    y: 148,
    w: 158,
    h: 74,
    title: "JSON Dataset",
    subtitle: "Trigger · 50+ records",
    accent: "#a855f7",
    payload: '{ "slug": "clinic-opd-jaipur", "type": "landing", "faqs": 4 }',
    Icon: Database,
  },
  {
    id: "worker",
    stage: 1,
    x: 234,
    y: 148,
    w: 162,
    h: 74,
    title: "Node.js Worker",
    subtitle: "Synthesize & validate",
    accent: "#8b5cf6",
    payload: "Validated 52 JSON records · 0 schema errors · 0 missing fields",
    Icon: Cpu,
  },
  {
    id: "pages",
    stage: 2,
    x: 454,
    y: 36,
    w: 172,
    h: 72,
    title: "Static Pages",
    subtitle: "HTML + semantic H1/H2",
    accent: "#22d3ee",
    payload: "Emitted /clinic-opd-jaipur, /opd-queue-software, +50 static routes",
    Icon: FileCode2,
  },
  {
    id: "schema",
    stage: 2,
    x: 454,
    y: 149,
    w: 172,
    h: 72,
    title: "Search-ready details",
    subtitle: "FAQ · Product · Article",
    accent: "#6366f1",
    payload: "Injected Schema.org page, breadcrumb and FAQ details for search engines",
    Icon: Braces,
  },
  {
    id: "sitemap",
    stage: 2,
    x: 454,
    y: 262,
    w: 172,
    h: 72,
    title: "XML Sitemap",
    subtitle: "Atomic lastmod sync",
    accent: "#e9c46a",
    payload: "Atomically updated /sitemap.xml with 52 new canonical URLs",
    Icon: Globe,
  },
  {
    id: "qa",
    stage: 3,
    x: 682,
    y: 88,
    w: 170,
    h: 74,
    title: "QA Link Gate",
    subtitle: "8/8 checks · 0 404s",
    accent: "#34d399",
    payload: "Pre-deploy crawler verified 100% internal links & canonical tags",
    Icon: ShieldCheck,
  },
  {
    id: "publish",
    stage: 3,
    x: 682,
    y: 208,
    w: 170,
    h: 74,
    title: "Edge Publish",
    subtitle: "+40% organic lift",
    accent: "#22d3ee",
    payload: "Deployed 52 static pages to CDN edge · 0 runtime DB queries",
    Icon: Sparkles,
  },
];

const EDGES: { id: string; from: NodeId; to: NodeId; stage: number; color: string }[] = [
  { id: "json-worker", from: "json", to: "worker", stage: 0, color: "#a855f7" },
  { id: "worker-pages", from: "worker", to: "pages", stage: 1, color: "#22d3ee" },
  { id: "worker-schema", from: "worker", to: "schema", stage: 1, color: "#818cf8" },
  { id: "worker-sitemap", from: "worker", to: "sitemap", stage: 1, color: "#e9c46a" },
  { id: "pages-qa", from: "pages", to: "qa", stage: 2, color: "#34d399" },
  { id: "schema-qa", from: "schema", to: "qa", stage: 2, color: "#34d399" },
  { id: "sitemap-publish", from: "sitemap", to: "publish", stage: 2, color: "#22d3ee" },
  { id: "pages-publish", from: "pages", to: "publish", stage: 2, color: "#22d3ee" },
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<NodeId, WorkflowNode>;

function edgePath(fromId: NodeId, toId: NodeId) {
  const a = NODE_MAP[fromId];
  const b = NODE_MAP[toId];
  const x1 = a.x + a.w;
  const y1 = a.y + a.h / 2;
  const x2 = b.x;
  const y2 = b.y + b.h / 2;
  const dx = Math.max(42, (x2 - x1) * 0.55);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export default function WorkflowTreeAnimation({ interactive = false }: { interactive?: boolean }) {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(reduced ? 3 : 0);
  const [playing, setPlaying] = useState(!reduced);
  const [runCount, setRunCount] = useState(14);
  const [pagesBuilt, setPagesBuilt] = useState(52);
  const [selected, setSelected] = useState<NodeId>("pages");

  useEffect(() => {
    if (reduced || !playing) return;
    const id = setInterval(() => {
      setStage((s) => {
        if (s >= 4) {
          setRunCount((r) => r + 1);
          setPagesBuilt((p) => (p >= 58 ? 50 : p + 2));
          return 0;
        }
        return s + 1;
      });
    }, 1150);
    return () => clearInterval(id);
  }, [playing, reduced]);

  const activeNode = NODE_MAP[selected];
  const generatedTreeChips = ["/clinic-jaipur", "/opd-queue", "/saas-mvp", "/seo-aeo"];

  return (
    <div
      data-theme="dark"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#070711]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px), radial-gradient(80% 70% at 50% 50%, rgba(139,92,246,0.14), transparent 70%)",
        backgroundSize: "20px 20px, 100% 100%",
      }}
    >
      {/* Top status bar inside workflow canvas */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0d0d1b]/90 px-3 py-1 text-[11px] text-white/85 backdrop-blur-md">
          <span
            className={`h-2 w-2 rounded-full ${
              playing && !reduced ? "animate-pulse bg-emerald-400" : "bg-cyan"
            }`}
          />
          <span className="font-mono text-white/90">Batch #{runCount}</span>
          <span className="text-white/40">·</span>
          <span className="text-cyan">{pagesBuilt} pages / day</span>
        </div>

        {interactive && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0d0d1b]/90 px-3 py-1 text-[11px] font-medium text-white/90 transition hover:border-white/30"
            >
              {playing ? <Pause className="h-3 w-3 text-amber-300" /> : <Play className="h-3 w-3 text-emerald-400" />}
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => {
                setStage(0);
                setPlaying(true);
                setRunCount((r) => r + 1);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet/40 bg-violet/20 px-3 py-1 text-[11px] font-medium text-white transition hover:bg-violet/35"
            >
              <RotateCw className="h-3 w-3" />
              Run workflow
            </button>
          </div>
        )}
      </div>

      {/* Horizontal n8n node tree */}
      <div className="relative flex-1 px-2 py-1">
        <svg
          viewBox="0 0 880 370"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Animated n8n-style horizontal workflow tree transforming JSON records into static pages, search-ready details, XML sitemaps, and QA checks"
        >
          <defs>
            <filter id="n8n-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Curved horizontal tree wires */}
          {EDGES.map((edge) => {
            const d = edgePath(edge.from, edge.to);
            const active = stage >= edge.stage + 1;
            const pulsing = !reduced && playing && stage === edge.stage;
            return (
              <g key={edge.id}>
                <path
                  d={d}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {(active || pulsing) && (
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={edge.color}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    animate={{ pathLength: 1, opacity: active ? 0.85 : 0.95 }}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                  />
                )}
                {pulsing && (
                  <circle r="4.5" fill={edge.color} filter="url(#n8n-glow)">
                    <animateMotion dur="0.95s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Horizontal tree nodes */}
          {NODES.map((node) => {
            const done = stage > node.stage;
            const running = stage === node.stage;
            const isSelected = interactive && selected === node.id;
            const Icon = node.Icon;

            return (
              <g
                key={node.id}
                onClick={interactive ? () => setSelected(node.id) : undefined}
                style={{ cursor: interactive ? "pointer" : "default" }}
              >
                {/* Node glow ring when running */}
                {running && !reduced && (
                  <motion.rect
                    x={node.x - 4}
                    y={node.y - 4}
                    width={node.w + 8}
                    height={node.h + 8}
                    rx={18}
                    fill="none"
                    stroke={node.accent}
                    strokeWidth="1.5"
                    initial={{ opacity: 0.2 }}
                    animate={{ opacity: [0.25, 0.9, 0.25] }}
                    transition={{ duration: 1.1, repeat: Infinity }}
                  />
                )}

                {/* Node card */}
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx={15}
                  fill="#111122"
                  stroke={
                    isSelected
                      ? "#22d3ee"
                      : running || done
                        ? node.accent
                        : "rgba(255,255,255,0.14)"
                  }
                  strokeWidth={isSelected || running ? 1.8 : 1.1}
                />

                {/* Left accent strip */}
                <rect
                  x={node.x + 1}
                  y={node.y + 12}
                  width={3.5}
                  height={node.h - 24}
                  rx={2}
                  fill={node.accent}
                  opacity={running || done ? 1 : 0.35}
                />

                {/* n8n input/output ports */}
                {node.stage > 0 && (
                  <circle
                    cx={node.x}
                    cy={node.y + node.h / 2}
                    r="4.2"
                    fill="#0d0d1b"
                    stroke={running || done ? node.accent : "rgba(255,255,255,0.35)"}
                    strokeWidth="1.6"
                  />
                )}
                {node.stage < 3 && (
                  <circle
                    cx={node.x + node.w}
                    cy={node.y + node.h / 2}
                    r="4.2"
                    fill={done ? node.accent : "#0d0d1b"}
                    stroke={running || done ? node.accent : "rgba(255,255,255,0.35)"}
                    strokeWidth="1.6"
                  />
                )}

                {/* Icon tile */}
                <foreignObject x={node.x + 12} y={node.y + 15} width={36} height={36}>
                  <div
                    className="grid h-9 w-9 place-items-center rounded-xl border border-white/10"
                    style={{ background: `${node.accent}22`, color: node.accent }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </foreignObject>

                {/* Labels */}
                <text
                  x={node.x + 56}
                  y={node.y + 30}
                  fill="#ffffff"
                  fontSize="12.5"
                  fontWeight="600"
                  fontFamily="var(--font-sans), sans-serif"
                >
                  {node.title}
                </text>
                <text
                  x={node.x + 56}
                  y={node.y + 49}
                  fill="#a1a1b5"
                  fontSize="10.2"
                  fontFamily="var(--font-mono), monospace"
                >
                  {node.subtitle}
                </text>

                {/* Done badge */}
                {done && (
                  <foreignObject x={node.x + node.w - 22} y={node.y + 6} width={18} height={18}>
                    <div className="grid h-4 w-4 place-items-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                    </div>
                  </foreignObject>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom output / inspector strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0b0b18]/90 px-4 py-2.5 text-[11px] backdrop-blur-md">
        {interactive ? (
          <p className="min-w-0 truncate font-mono text-white/85">
            <span className="mr-2 text-cyan">[{activeNode.title}]</span>
            <span className="text-fog">{activeNode.payload}</span>
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-fog">Pages created:</span>
            {generatedTreeChips.map((slug) => (
              <span
                key={slug}
                className="rounded-md border border-cyan/25 bg-cyan/[0.08] px-2 py-0.5 font-mono text-[10px] text-cyan"
              >
                {slug}
              </span>
            ))}
          </div>
        )}
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
          n8n-style tree · 0 runtime queries
        </span>
      </div>
    </div>
  );
}
