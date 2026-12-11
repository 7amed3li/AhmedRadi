"use client";

import React, { useEffect, useRef } from "react";
import { arNum } from "@/lib/utils";
import { ParallaxImg } from "@/components/Parallax";
import type { SitePhoto } from "@/data/photos";

export interface GalleryItem {
  photo: SitePhoto;
  /** Existing copy only: the category this photograph belongs to. */
  label: string;
  tall?: boolean;
}

/**
 * Desktop-only horizontal gallery driven by vertical scroll: the
 * section pins for three viewport heights while the photo track
 * travels sideways. In this RTL layout the track overflows to the
 * left, so it translates rightwards as the page scrolls down.
 * Labels are category names, never descriptions of the pictures.
 * Mobile keeps the masonry wall; this component renders nothing
 * below lg.
 */
export default function HorizontalGallery({ items }: { items: GalleryItem[] }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!outer || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (bar) bar.style.transform = "scaleX(1)";
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = outer.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      const overflow = track.scrollWidth - window.innerWidth;
      const maxShift = Math.max(0, overflow + window.innerWidth * 0.06);
      track.style.transform = `translateX(${(p * maxShift).toFixed(1)}px)`;
      if (bar) bar.style.transform = `scaleX(${(0.06 + p * 0.94).toFixed(3)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={outerRef} className="relative hidden lg:block" style={{ height: "320vh" }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div
          ref={trackRef}
          className="flex items-center gap-6 px-[6vw] w-max will-change-transform"
        >
          {items.map((item, i) => (
            <figure
              key={item.photo.src}
              className={`relative shrink-0 overflow-hidden border border-ink-900 bg-ink-950 ${
                item.tall ? "h-[68vh] aspect-[4/5]" : "h-[54vh] aspect-[3/2]"
              }`}
            >
              <ParallaxImg
                src={item.photo.src}
                alt={item.photo.alt}
                sizes="60vw"
                className="absolute inset-0"
              />
              <figcaption className="absolute bottom-4 right-4 flex items-center gap-3 bg-ink-950/85 text-white px-3.5 py-2">
                <span className="display-num text-lg">
                  {arNum((i + 1).toString().padStart(2, "0"))}
                </span>
                <span className="text-[13px] font-bold">{item.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Travel progress */}
        <div className="relative h-[2px] bg-line mx-[6vw] mt-10" aria-hidden="true">
          <div
            ref={barRef}
            className="absolute inset-y-0 right-0 w-full bg-brass-600 origin-right"
            style={{ transform: "scaleX(0.06)" }}
          />
        </div>
      </div>
    </div>
  );
}
