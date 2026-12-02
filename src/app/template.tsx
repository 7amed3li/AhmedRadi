"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

/** Page transition: a soft fade on every navigation. Opacity only, so
 *  sticky elements inside pages keep working after the transition. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
