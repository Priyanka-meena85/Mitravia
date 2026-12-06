"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Scene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => <Orb /> });

function Orb() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="h-72 w-72 rounded-full bg-[radial-gradient(circle_at_35%_30%,#a78bfa,#3b2a8c_45%,transparent_70%)] opacity-70 blur-2xl animate-float" />
    </div>
  );
}

/** Loads the WebGL scene only on the client, after idle, and skips it for reduced-motion users. */
export default function HeroCanvas() {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => setReady(true));
    else setTimeout(() => setReady(true), 200);
  }, []);

  if (reduced || !ready) return <Orb />;
  return (
    <div className="absolute inset-0">
      <Scene />
    </div>
  );
}
