"use client";

import React, { useEffect, useState } from "react";

export interface ServiceNavItem {
  id: string;
  label: string;
}

/** Sticky in-page navigation with scrollspy highlighting. The brass
 *  reading-progress rule now lives in the site header itself, so this
 *  bar carries only the section links. */
export default function ServiceNav({ items }: { items: ServiceNavItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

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
    </div>
  );
}
