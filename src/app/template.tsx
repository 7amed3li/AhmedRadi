"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

/** Page transition: a short soft fade on every navigation, capped at
 *  200ms so it never reads as delay. Opacity only, so sticky elements
 *  inside pages keep working after the transition, and there is no
 *  exit-wait: the new page is interactive immediately. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
