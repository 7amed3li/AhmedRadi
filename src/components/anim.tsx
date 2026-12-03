"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useInView,
  animate,
} from "motion/react";
import { arNum } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Arms the hidden state for a scroll reveal, client-side only.
 * Server-rendered HTML and the first paint are always fully visible;
 * only after mount, and only when the element sits entirely outside
 * the viewport, may it hide and wait for its scroll reveal. Under
 * reduced motion it never hides, so content is simply there.
 */
export function useArmHidden(ref: React.RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  useIsoLayoutEffect(() => {
    if (reduce === null) return;
    if (reduce) {
      setHidden(false);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    if (rect.top >= window.innerHeight || rect.bottom <= 0) {
      setHidden(true);
    }
  }, [ref, reduce]);
  return hidden;
}

/** Scroll-triggered reveal: rises and fades in once, when it enters view.
 *  Visible by default; the hidden state is an enhancement armed after
 *  mount for off-screen elements only (see useArmHidden). */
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
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const show = !hidden || inView;
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={false}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.75, delay: show ? delay : 0, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Entrance choreography for above-the-fold content (runs on mount).
 *  SSR renders it visible; on the client the hidden frame is applied
 *  in a layout effect (before paint, zero duration) and the entrance
 *  then plays as a pure enhancement. Static under reduced motion. */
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
  return (
    <motion.div
      className={className}
      initial={false}
      animate={phase === 1 ? { opacity: 0, y } : { opacity: 1, y: 0 }}
      transition={
        phase === 1
          ? { duration: 0 }
          : { duration: 0.85, delay, ease: EASE }
      }
    >
      {children}
    </motion.div>
  );
}

/** Stagger container: children wrapped in <Item> rise one after another.
 *  Same visible-by-default contract as Reveal. */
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
  const hidden = useArmHidden(ref);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={!hidden || inView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Item({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 26 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated counter for the stat band. Animates every digit group in the
 * value string from zero to its target (handles ranges like "24–48" and
 * zero-padded values like "06"), preserving all non-digit characters.
 */
export function Counter({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduce) {
      node.textContent = arNum(value);
      return;
    }
    node.textContent = arNum(value.replace(/\d+/g, (m) => "0".repeat(m.length)));
    if (!inView) return;
    const controls = animate(0, 1, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (t) => {
        if (!ref.current) return;
        ref.current.textContent = arNum(value.replace(/\d+/g, (m) => {
          const target = parseInt(m, 10);
          return Math.round(target * t)
            .toString()
            .padStart(m.length, "0");
        }));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {arNum(value)}
    </span>
  );
}

/**
 * Headline reveal: the title rises word by word, each word clipped by
 * its own mask, the first time it enters the viewport. Word-level (not
 * line-level) so Arabic titles can wrap at any width without a word
 * ever being cut in half. Static text under reduced motion.
 */
export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.05, delayChildren: delay } },
      }}
    >
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em]">
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: "112%" },
                show: { y: "0%", transition: { duration: 0.7, ease: EASE } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </motion.span>
  );
}
