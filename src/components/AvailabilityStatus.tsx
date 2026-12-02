"use client";

import React, { useEffect, useState } from "react";

/**
 * Live availability from the office's own declared hours in the config
 * (Saturday to Thursday, 09:00 to 21:00, Asia/Riyadh). Computed on the
 * client after mount so the server render never disagrees with the
 * visitor's clock. Closed hours still route to WhatsApp, since
 * messages are answered asynchronously anyway.
 */
function isOfficeOpen(now: Date): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Riyadh",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hour = parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10);
  if (weekday === "Fri") return false;
  return hour >= 9 && hour < 21;
}

export default function AvailabilityStatus({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const tick = () => setOpen(isOfficeOpen(new Date()));
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);

  if (open === null) {
    return <span className={`inline-flex h-5 ${className}`} aria-hidden="true" />;
  }

  return (
    <span
      className={`inline-flex items-center gap-2 text-[12.5px] font-bold ${
        dark ? "text-slate-200" : "text-slate-600"
      } ${className}`}
      role="status"
    >
      <span className="relative flex w-2.5 h-2.5 shrink-0">
        {open && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
        )}
        <span
          className={`relative inline-flex rounded-full w-2.5 h-2.5 ${
            open ? "bg-emerald-500" : "bg-brass-500"
          }`}
        />
      </span>
      {open ? "المكتب متاح الآن" : "المكتب مغلق الآن، اترك رسالتك عبر واتساب"}
    </span>
  );
}
