"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Page transition: a short soft fade on every navigation, capped at
 *  200ms so it never reads as delay. Opacity only, so sticky elements
 *  inside pages keep working after the transition, and there is no
 *  exit-wait: the new page is interactive immediately.
 *  SSR renders the page fully visible; the fade is an enhancement
 *  applied client-side before first paint, never a hidden state
 *  baked into the HTML. Under reduced motion there is no wrapper
 *  and no fade at all. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  useIsoLayoutEffect(() => {
    if (reduce === null || reduce) return;
    setPhase(1);
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setPhase(2));
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [reduce]);
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={false}
      animate={{ opacity: phase === 1 ? 0 : 1 }}
      transition={{ duration: phase === 1 ? 0 : 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
