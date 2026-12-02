"use client";

import React, { useLayoutEffect, useState } from "react";

/**
 * One-time ink curtain over the homepage hero: an ink sheet that lifts
 * (clip-path) to reveal the photograph and the headline choreography.
 * CSS-animated so it never waits for hydration; shown once per browser
 * session (sessionStorage), never under reduced motion (CSS hides it,
 * and it is also removed from the DOM after the lift).
 */
export default function HeroCurtain() {
  const [show, setShow] = useState(true);

  useLayoutEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("hero-curtain-seen") === "1";
      if (!seen) sessionStorage.setItem("hero-curtain-seen", "1");
    } catch {
      seen = false;
    }
    if (seen) {
      setShow(false);
      return;
    }
    const t = setTimeout(() => setShow(false), 1100);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;
  return (
    <div
      aria-hidden="true"
      className="hero-curtain absolute inset-0 z-30 bg-ink-950 pointer-events-none"
    />
  );
}
