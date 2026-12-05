"use client";

import React, { useEffect, useRef, useState } from "react";

export interface ServiceNavItem {
  id: string;
  label: string;
}

/** Sticky in-page navigation with scrollspy highlighting. The brass
 *  reading-progress rule now lives in the site header itself, so this
 *  bar carries only the section links.
 *
 *  The bar scrolls horizontally on narrow screens (8 long Arabic
 *  labels never fit a phone width). Two details keep a half-visible
 *  item from reading as broken layout: a soft fade appears on an edge
 *  only while content hides beyond it, and the active item is scrolled
 *  into full view whenever the scrollspy moves. Items also snap, so a
 *  swipe settles on whole labels instead of mid-word cuts. */
export default function ServiceNav({ items }: { items: ServiceNavItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");
  const [startHidden, setStartHidden] = useState(false);
  const [endHidden, setEndHidden] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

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

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll("a"));
    if (links.length < 2) return;
    const edgeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === links[0]) setStartHidden(!entry.isIntersecting);
          if (entry.target === links[links.length - 1])
            setEndHidden(!entry.isIntersecting);
        }
      },
      { root: nav, threshold: 1 }
    );
    edgeObserver.observe(links[0]);
    edgeObserver.observe(links[links.length - 1]);
    return () => edgeObserver.disconnect();
  }, [items]);

  useEffect(() => {
    if (!active) return;
    const nav = navRef.current;
    const link = nav?.querySelector(`a[href="#${active}"]`);
    link?.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
  }, [active]);

  return (
    <div className="sticky top-[4.68rem] z-30 bg-paper/95 backdrop-blur-md border-b border-line relative">
      <nav
        ref={navRef}
        aria-label="أقسام الخدمة"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1.5 overflow-x-auto scrollbar-none snap-x snap-proximity scroll-px-4 py-2.5"
      >
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? "true" : undefined}
            className={`whitespace-nowrap shrink-0 snap-start px-3 py-1.5 text-[12px] font-bold transition-colors ${
              active === item.id
                ? "bg-ink-900 text-white"
                : "text-slate-600 hover:text-ink-900 hover:bg-mist"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-paper to-transparent pointer-events-none transition-opacity duration-200 ${
          startHidden ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-paper to-transparent pointer-events-none transition-opacity duration-200 ${
          endHidden ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
