"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useInView,
  animate,
} from "motion/react";
import { arNum } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Scroll-triggered reveal: rises and fades in once, when it enters view. */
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
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Entrance choreography for above-the-fold content (runs on mount). */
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
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Stagger container: children wrapped in <Item> rise one after another. */
export function Stagger({
  children,
  className,
  gap = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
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
    <span ref={ref} dir="ltr" className={className}>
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
