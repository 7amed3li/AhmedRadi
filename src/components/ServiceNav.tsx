"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export interface ServiceNavItem {
  id: string;
  label: string;
}

/** Sticky in-page navigation with scrollspy highlighting. */
export default function ServiceNav({ items }: { items: ServiceNavItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-[4.68rem] z-30 bg-paper/95 backdrop-blur-md border-b border-line relative">
      <nav
        aria-label="أقسام الخدمة"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 overflow-x-auto scrollbar-none py-2.5"
      >
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? "true" : undefined}
            className={`whitespace-nowrap px-3 py-1.5 text-[12px] font-bold transition-colors ${
              active === item.id
                ? "bg-ink-900 text-white"
                : "text-slate-600 hover:text-ink-900 hover:bg-mist"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
      {/* Reading progress: a brass rule under the header, scrollspy's companion */}
      <motion.span
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-[2px] w-full bg-brass-600 origin-right"
        style={{ scaleX: reduce ? 1 : progress }}
      />
    </div>
  );
}
