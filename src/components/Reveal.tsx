"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & { delay?: number; y?: number };

/**
 * Scroll-reveal without a JS animation library. Content is visible in the server HTML; on desktop,
 * elements that start below the fold are hidden just before they scroll into view and faded in with
 * a CSS transition. Mobile and reduced-motion visitors never get the effect (nothing to hydrate).
 */
export default function Reveal({ delay = 0, y = 24, children, className = "", style, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen
    el.style.setProperty("--rv-y", `${y}px`);
    el.style.setProperty("--rv-delay", `${delay}s`);
    el.classList.add("rv-hide");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("rv-in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, y]);

  return (
    <div ref={ref} className={className} style={style} {...rest}>
      {children}
    </div>
  );
}
