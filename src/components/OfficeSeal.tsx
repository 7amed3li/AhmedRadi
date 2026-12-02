import React, { useId } from "react";

/**
 * The office seal: pure typography set as a stamp. The office name runs
 * around a double ring (SVG textPath), the centre carries the existing
 * Saudi Building Code line. No illustration, only type, rings and two
 * small diamond stops. Colour comes from currentColor, so the same
 * seal stamps brass on paper and pale brass on ink.
 */
export default function OfficeSeal({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pathId = `seal-ring-${uid}`;
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label="ختم مكتب أحمد راضي للاستشارات الهندسية والمساحية"
      className={className}
      style={style}
      aria-hidden={false}
    >
      <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <defs>
        <path
          id={pathId}
          d="M 100,100 m -84,0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0"
          fill="none"
        />
      </defs>
      <text
        fontSize="15.5"
        fontWeight="700"
        fill="currentColor"
        letterSpacing="0.5"
        style={{ fontFamily: "var(--font-cairo), sans-serif" }}
      >
        <textPath href={`#${pathId}`} startOffset="2%">
          أحمد راضي للاستشارات الهندسية والمساحية
        </textPath>
      </text>
      {/* two diamond stops closing the ring's lower arc */}
      <path d="M100 190 l5 -6 -5 -6 -5 6 Z" fill="currentColor" transform="translate(-38 -6)" />
      <path d="M100 190 l5 -6 -5 -6 -5 6 Z" fill="currentColor" transform="translate(38 -6)" />
      <text
        x="100"
        y="98"
        textAnchor="middle"
        fontSize="33"
        fontWeight="900"
        fill="currentColor"
        style={{ fontFamily: "var(--font-cairo), sans-serif", letterSpacing: "1px" }}
      >
        SBC
      </text>
      <line x1="66" y1="110" x2="134" y2="110" stroke="currentColor" strokeWidth="1.2" />
      <text
        x="100"
        y="130"
        textAnchor="middle"
        fontSize="13.5"
        fontWeight="700"
        fill="currentColor"
        style={{ fontFamily: "var(--font-cairo), sans-serif" }}
      >
        كود البناء السعودي
      </text>
    </svg>
  );
}
