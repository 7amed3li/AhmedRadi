"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { arNum } from "@/lib/utils";

/* Motion without a library: IntersectionObserver arms the same
   reveals the site always had, CSS transitions do the moving.
   Server HTML and first paint are fully visible; only off-screen
   elements may hide after mount and wait for their scroll reveal.
   Reduced motion never hides anything. */

export const EASE = [0.16, 1, 0.3, 1] as const;
const EASE_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function prefersReduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function useInViewOnce<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  rootMargin = "-60px",
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced() || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/** Arms the hidden state for a scroll reveal, client-side only. */
export function useArmHidden(ref: React.RefObject<HTMLElement | null>) {
  const [hidden, setHidden] = useState(false);
  useIsoLayoutEffect(() => {
    if (prefersReduced()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    if (rect.top >= window.innerHeight || rect.bottom <= 0) {
      setHidden(true);
    }
  }, [ref]);
  return hidden;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hidden = useArmHidden(ref);
  const inView = useInViewOnce(ref);
  const show = !hidden || inView;
  const transition = `opacity 0.75s ${EASE_CSS} ${show ? delay : 0}s, transform 0.75s ${EASE_CSS} ${show ? delay : 0}s`;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: show ? 1 : 0,
        transform: show ? "none" : `translateY(${y}px)`,
        transition,
      }}
    >
      {children}
    </div>
  );
}

/** Entrance choreography for above-the-fold content. Pure CSS
 *  animation, so it plays on first paint without waiting for
 *  hydration; static under reduced motion (CSS). */
export function Entrance({
  children,
  className,
  delay = 0,
  y = 34,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <div
      className={`entrance ${className ?? ""}`}
      style={
        {
          animationDelay: `${delay}s`,
          "--entrance-y": `${y}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}

export function Stagger({
  children,
  className,
  gap = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(ref, "-40px");
  return (
    <div
      ref={ref}
      className={`stagger ${inView ? "stagger-show" : ""} ${className ?? ""}`}
      style={{ "--stagger-gap": `${gap}s` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export function Item({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`stagger-item ${className ?? ""}`}>{children}</div>;
}

/** Animated counter for the stat band, rAF driven. */
export function Counter({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInViewOnce(ref, "-40px");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (prefersReduced()) {
      node.textContent = arNum(value);
      return;
    }
    node.textContent = arNum(
      value.replace(/\d+/g, (m) => "0".repeat(m.length)),
    );
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1600);
      const eased = 1 - Math.pow(1 - t, 4);
      if (ref.current) {
        ref.current.textContent = arNum(
          value.replace(/\d+/g, (m) => {
            const target = parseInt(m, 10);
            return Math.round(target * eased)
              .toString()
              .padStart(m.length, "0");
          }),
        );
      }
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {arNum(value)}
    </span>
  );
}

/** Headline reveal: words rise through their masks on first paint
 *  (CSS animation, no hydration wait). The text is always in the
 *  DOM for readers and agents; only the paint is choreographed. */
export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span className={className}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em]">
            <span
              className="word-reveal-word inline-block"
              style={{ animationDelay: `${delay + i * 0.05}s` }}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </span>
  );
}
