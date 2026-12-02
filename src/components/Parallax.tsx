"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Parallax layer for full-bleed photo bands: the layer is taller than
 * its frame and drifts against the scroll. Static under reduced motion.
 * Place inside a relative, overflow-hidden parent.
 */
export function ParallaxLayer({
  children,
  amount = 44,
}: {
  children: React.ReactNode;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden={false}>
      <motion.div
        className="absolute inset-x-0 -top-16 -bottom-16"
        style={{ y: reduce ? 0 : y }}
      >
        {children}
      </motion.div>
    </div>
  );
}
