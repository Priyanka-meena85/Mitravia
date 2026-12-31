"use client";

import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Loads framer-motion's animation engine after the page is interactive instead of in the first bundle. */
const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export default function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>;
}
