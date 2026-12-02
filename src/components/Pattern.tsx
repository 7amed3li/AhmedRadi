import React from "react";

/**
 * Hand-authored Saudi geometric pattern system (Najdi / Salmani vocabulary).
 * Used sparingly: document borders, section rules, one ink band.
 * Never as wallpaper.
 */

/** Stepped Najdi frieze: a row of stepped merlons, drawn as one ruled band. */
export function NajdiBand({
  className = "",
  tone = "var(--color-brass-600)",
}: {
  className?: string;
  tone?: string;
}) {
  const steps = Array.from({ length: 30 }, (_, i) => i);
  const w = 24; // width of one stepped unit
  return (
    <svg
      viewBox={`0 0 ${steps.length * w} 18`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={{ display: "block", width: "100%", height: "14px" }}
    >
      {steps.map((i) => {
        const x = i * w;
        return (
          <path
            key={i}
            d={`M ${x} 18 L ${x} 10 L ${x + 6} 10 L ${x + 6} 4 L ${x + 12} 4 L ${x + 12} 10 L ${x + 18} 10 L ${x + 18} 18`}
            fill="none"
            stroke={tone}
            strokeWidth="1.4"
          />
        );
      })}
    </svg>
  );
}

/** Eight-point star tessellation, for a single ink band at very low contrast. */
export function StarLattice({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="100%" height="100%">
      <defs>
        <pattern id="najdi-star" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1">
            <path d="M28 6 L35 21 L50 28 L35 35 L28 50 L21 35 L6 28 L21 21 Z" />
            <rect x="14" y="14" width="28" height="28" />
            <circle cx="28" cy="28" r="2.5" />
            <path d="M0 0 L10 10 M56 0 L46 10 M0 56 L10 46 M56 56 L46 46" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#najdi-star)" />
    </svg>
  );
}

/** A framed document figure: ink plate, hairline frame, caption register. */
export function FigurePlate({
  number,
  caption,
  children,
  className = "",
}: {
  number: string;
  caption: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="border border-ink-900 bg-ink-950 p-4 sm:p-5">{children}</div>
      <figcaption className="flex items-baseline gap-3 border-b border-line pt-2.5 pb-2 text-[13px] text-slate-500">
        <span className="font-display font-bold text-brass-700 tnum">شكل {number}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
