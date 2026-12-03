"use client";

import React from "react";
import { usePathname } from "next/navigation";

/**
 * The page column. Bottom padding clears the fixed mobile sticky bar;
 * /hamed-mohamed hides that bar (its contact actions are the
 * developer's own), so it needs no clearance there.
 */
export default function PageMain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const clearsBar = pathname !== "/hamed-mohamed";
  return <main className={`flex-1 ${clearsBar ? "pb-16 md:pb-0" : ""}`}>{children}</main>;
}
