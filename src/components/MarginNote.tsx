import React from "react";
import { Reveal } from "@/components/anim";

/**
 * A hand-placed margin note: one sentence that already exists in the
 * service's own content (a warning or a condition), lifted beside the
 * text like an engineer's pencil note in the margin of a file. Slightly
 * rotated on desktop, underlined with a single hand stroke. The note
 * text is passed in verbatim from the page; nothing is rewritten.
 */
export default function MarginNote({ text }: { text: string }) {
  return (
    <Reveal>
      <aside className="relative bg-brass-50 border border-brass-600/35 p-4 sm:p-5 lg:-rotate-[1.3deg] shadow-[0_14px_28px_-18px_rgba(125,95,39,0.55)]">
        <span className="font-data text-[11px] font-bold tracking-wide text-brass-700 block mb-1.5">
          ملحوظة
        </span>
        {/* The note itself is handwriting: Aref Ruqaa, run larger than
            print because Ruqaa letterforms read small. */}
        <p className="font-hand text-[1.22rem] text-slate-700 leading-[1.9]">{text}</p>
        <svg
          viewBox="0 0 240 12"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-3/4 h-[7px] mt-2 text-brass-600/80"
        >
          <path
            d="M3 8 C 55 2.5, 120 11, 176 5.5 C 200 3.2, 224 6.5, 237 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </aside>
    </Reveal>
  );
}

/**
 * A pull quote: one existing sentence, set at display size with a
 * large brass quotation mark. The sentence is passed in verbatim.
 */
export function PullQuote({
  text,
  dark = false,
  className = "",
}: {
  text: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <span
        aria-hidden="true"
        className="font-display block text-[4.2rem] leading-[0.55] text-brass-500 select-none"
      >
        «
      </span>
      <blockquote
        className={`font-display text-[1.55rem] sm:text-[2.05rem] font-extrabold leading-[1.65] mt-3 ${
          dark ? "text-white" : "text-ink-900"
        }`}
      >
        {text}
      </blockquote>
    </figure>
  );
}
