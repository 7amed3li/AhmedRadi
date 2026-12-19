"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { SitePhoto } from "@/data/photos";

/**
 * Before/after comparison of ONE photograph: the original on one side,
 * the same image with a blue colour treatment on the other, split by a
 * draggable divider. It is honestly labelled as a colour treatment of
 * the same photo; nothing is drawn on the image, no data is faked.
 */
export default function BeforeAfter({ photo }: { photo: SitePhoto }) {
  const [pos, setPos] = useState(55);

  return (
    <figure>
      <div className="relative aspect-[3/2] sm:aspect-[21/10] overflow-hidden border border-ink-900 bg-ink-950 select-none">
        {/* Original */}
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
          draggable={false}
        />
        {/* Same photo, blue colour treatment */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${100 - pos}%)` }}
          aria-hidden="true"
        >
          <Image
            src={photo.src}
            alt={`${photo.alt}، بمعالجة لونية زرقاء`}
            fill
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover [filter:saturate(0.3)_hue-rotate(185deg)_brightness(0.95)_contrast(1.07)]"
            draggable={false}
          />
        </div>

        <span className="absolute top-3 right-3 bg-ink-950/85 text-white text-[11px] font-bold px-2.5 py-1 pointer-events-none">
          معالجة لونية
        </span>
        <span className="absolute top-3 left-3 bg-paper/95 text-ink-900 text-[11px] font-bold px-2.5 py-1 pointer-events-none">
          الصورة الأصلية
        </span>

        {/* Divider + grip */}
        <div
          className="absolute inset-y-0 w-[2px] bg-brass-400 shadow-[0_0_0_1px_rgba(6,10,19,0.35)] pointer-events-none"
          style={{ insetInlineStart: `${pos}%` }}
          aria-hidden="true"
        >
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 right-0 w-10 h-10 rounded-full bg-ink-950 border-2 border-brass-400 flex items-center justify-center text-brass-300 text-sm font-black">
            ↔
          </span>
        </div>

        <input
          type="range"
          min={4}
          max={96}
          value={pos}
          onChange={(e) => setPos(parseInt(e.target.value, 10))}
          aria-label="اسحب للتنقل بين الصورة الأصلية ومعالجتها اللونية"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
      <figcaption className="border-b border-line pt-3 pb-2.5 text-[13px] text-slate-600">
        الصورة نفسها بمعالجتين لونيتين: الأصلية، ومعالجة زرقاء بلون الحبر
      </figcaption>
    </figure>
  );
}
