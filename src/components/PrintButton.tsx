"use client";

import React from "react";
import { PrinterIcon } from "@/components/Icons";

/** Print trigger for the service summary sheet (styled by the global
 *  print stylesheet; on screen this is just a button). */
export default function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="tap no-print w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-white text-ink-900 hover:bg-mist border border-line-strong transition-colors"
    >
      <PrinterIcon size={15} className="text-brass-600" />
      <span>{label}</span>
    </button>
  );
}
