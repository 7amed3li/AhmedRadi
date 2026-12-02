"use client";

import React, { useRef } from "react";
import Image from "next/image";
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

/**
 * Inner parallax for a single photograph: the frame stays put while the
 * image itself drifts inside it as the frame crosses the viewport.
 * The image layer is taller than the frame (9% bleed on each side) and
 * translates by `amount` percent of its own height in each direction.
 * Static under reduced motion. The component renders its own frame, so
 * give it the frame's sizing classes (aspect, height, absolute inset).
 */
export function ParallaxImg({
  src,
  alt,
  sizes,
  priority = false,
  amount = 5.5,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  amount?: number;
  className?: string;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-x-0 -inset-y-[9%]"
        style={{ y: reduce ? "0%" : y }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}
