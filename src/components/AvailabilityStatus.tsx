import React from "react";
import AvailabilityTicker from "@/components/AvailabilityTicker";

/**
 * Live availability from the office's own declared hours in the
 * config (Saturday to Thursday, 09:00 to 21:00, Asia/Riyadh).
 * The server render is deliberately neutral (the declared hours,
 * no open or closed claim): pages are prerendered, so a server
 * verdict would freeze whatever the build clock said and could
 * tell a Saturday-morning visitor the office is closed. The
 * client ticker sets the real متاح or مغلق state on mount from
 * Asia/Riyadh time and keeps it current every minute.
 */
export default function AvailabilityStatus({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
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
          style={{ display: "none" }}
        />
        <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-current" />
      </span>
      <span data-availability-text>
        ساعات العمل السبت إلى الخميس ٩ صباحاً إلى ٩ مساءً بتوقيت السعودية، والجمعة إجازة
      </span>
      <AvailabilityTicker />
    </span>
  );
}
