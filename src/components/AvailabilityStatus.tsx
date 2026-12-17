import React from "react";
import { cacheLife } from "next/cache";
import AvailabilityTicker from "@/components/AvailabilityTicker";
import { isOfficeOpen } from "@/lib/officeHours";

/**
 * Live availability from the office's own declared hours in the
 * config (Saturday to Thursday, 09:00 to 21:00, Asia/Riyadh).
 * The status text renders on the server, cached for minutes, so
 * it is part of the first paint; a tiny client ticker then keeps
 * it honest to the visitor's clock. Closed hours still route to
 * WhatsApp, since messages are answered asynchronously anyway.
 */
async function officeOpenCached(): Promise<boolean> {
  "use cache";
  cacheLife("minutes");
  return isOfficeOpen(new Date());
}

export default async function AvailabilityStatus({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const open = await officeOpenCached();
  return (
    <span
      className={`inline-flex items-center gap-2 text-[12.5px] font-bold ${
        dark ? "text-slate-300" : "text-slate-600"
      } ${className}`}
      role="status"
    >
      <span className="relative flex w-2.5 h-2.5 shrink-0">
        <span
          data-availability-ping
          className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-60"
          style={{ display: open ? undefined : "none" }}
        />
        <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-current" />
      </span>
      <span data-availability-text>
        {open ? "المكتب متاح الآن" : "المكتب مغلق الآن، اترك رسالتك عبر واتساب مع صورة الصك والموقع، والرد السبت إلى الخميس ٩ صباحاً إلى ٩ مساءً"}
      </span>
      <AvailabilityTicker />
    </span>
  );
}
