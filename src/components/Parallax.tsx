"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

/* Scroll drift without a library: one rAF-throttled scroll listener
 * per layer, direct style writes, no re-renders. Static under
 * reduced motion. */

/* One shared scroll listener for every parallax layer on the page. */
const parallaxJobs = new Set<() => void>();
let parallaxRaf = 0;
function parallaxTick() {
  if (parallaxRaf) return;
  parallaxRaf = requestAnimationFrame(() => {
    parallaxRaf = 0;
    parallaxJobs.forEach((job) => job());
  });
}

function useParallax<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  apply: (el: T, progress: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (vh - rect.top) / (vh + rect.height);
      apply(el, Math.min(1, Math.max(0, progress)));
    };
    parallaxJobs.add(update);
    if (parallaxJobs.size === 1) {
      window.addEventListener("scroll", parallaxTick, { passive: true });
      window.addEventListener("resize", parallaxTick);
    }
    update();
    return () => {
      parallaxJobs.delete(update);
      if (parallaxJobs.size === 0) {
        window.removeEventListener("scroll", parallaxTick);
        window.removeEventListener("resize", parallaxTick);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

export function ParallaxLayer({
  children,
  amount = 44,
}: {
  children: React.ReactNode;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  useParallax(ref, (_el, p) => {
    if (innerRef.current) {
      innerRef.current.style.transform = `translateY(${(-amount + p * amount * 2).toFixed(1)}px)`;
    }
  });
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div ref={innerRef} className="absolute inset-x-0 -top-16 -bottom-16">
        {children}
      </div>
    </div>
  );
}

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
  const innerRef = useRef<HTMLDivElement>(null);
  useParallax(ref, (_el, p) => {
    if (innerRef.current) {
      innerRef.current.style.transform = `translateY(${(-amount + p * amount * 2).toFixed(2)}%)`;
    }
  });
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="absolute inset-x-0 -inset-y-[9%]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={68}
          className={`object-cover ${imgClassName}`}
        />
      </div>
    </div>
  );
}
