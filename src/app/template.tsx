import React from "react";

/** Page transition: a short soft CSS fade on every navigation,
 *  capped at 200ms so it never reads as delay. Static under
 *  reduced motion (CSS). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
