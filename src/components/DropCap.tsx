import React from "react";

/**
 * Lead paragraph with a framed initial: the first letter is lifted out
 * and set large in a brass frame (the print-Arabic way of doing a drop
 * cap), the rest of the paragraph flows around it. Text is untouched;
 * the full paragraph stays available to screen readers as sr-only text.
 */
export default function DropCapText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const first = text.charAt(0);
  const rest = text.slice(1);
  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" style={{ display: "contents" }}>
        <span className="initial-cap">{first}</span>
        {rest}
      </span>
    </p>
  );
}
