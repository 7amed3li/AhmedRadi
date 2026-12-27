import React from "react";

/**
 * Lead paragraph. The first letter used to be lifted into a framed box,
 * which separated it from the rest of the Arabic word; the paragraph now
 * renders as one connected text.
 */
export default function DropCapText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return <p className={className}>{text}</p>;
}
