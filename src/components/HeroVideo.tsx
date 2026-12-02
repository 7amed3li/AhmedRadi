"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Homepage hero film: a short muted looping stock clip (aerial over a
 * construction excavation, Pexels 16227945, graded with the site's own
 * warm/ink recipe and compressed to 720p). It only ever mounts on
 * large screens, never under reduced motion, and never on a Save-Data
 * connection; everywhere else the graded Riyadh photograph underneath
 * is the hero. The poster is that same photograph.
 */
export default function HeroVideo({ poster }: { poster: string }) {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    setEnabled(true);
  }, [reduce]);

  if (!enabled) return null;

  return (
    <video
      className="absolute inset-0 w-full h-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
    >
      <source src="/videos/hero-construction.mp4" type="video/mp4" />
    </video>
  );
}
