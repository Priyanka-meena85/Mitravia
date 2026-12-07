"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number };

export default function Reveal({ delay = 0, y = 24, children, ...rest }: Props) {
  const [mobile, setMobile] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 767px)").matches);
  }, []);

  const skipMotion = Boolean(mobile || reduced);

  return (
    <motion.div
      initial={skipMotion ? false : { opacity: 0, y }}
      animate={skipMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={skipMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={skipMotion ? { duration: 0 } : { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
