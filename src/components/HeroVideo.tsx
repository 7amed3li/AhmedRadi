"use client";

import React, { useEffect, useState } from "react";

/**
 * Homepage hero film: a short muted looping stock clip. It mounts
 * only on large screens, never under reduced motion or Save-Data,
 * and only after the first interaction or a long idle, so the graded
 * Riyadh photograph underneath carries the first paint and the
 * film fades in over it. No poster attribute: the photograph is
 * already on screen, a poster would download it twice.
 */
export default function HeroVideo() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    let timer = 0;
    const start = () => setEnabled(true);
    const arm = () => {
      timer = window.setTimeout(start, 10000);
      window.addEventListener("pointerdown", start, { once: true });
      window.addEventListener("keydown", start, { once: true });
      window.addEventListener("scroll", start, { once: true, passive: true });
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.removeEventListener("scroll", start);
      window.clearTimeout(timer);
    };
  }, []);

  if (!enabled) return null;

  return (
    <video
      className="absolute inset-0 w-full h-full object-cover panel-in"
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    >
      <source src="/videos/hero-construction.mp4" type="video/mp4" />
    </video>
  );
}
