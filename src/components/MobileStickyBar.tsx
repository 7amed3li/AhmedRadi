"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { WhatsAppIcon, FileTextIcon } from "@/components/Icons";

/**
 * Mobile quick-contact bar. The office number is WhatsApp only, so the
 * bar carries exactly two actions: the WhatsApp conversation (primary)
 * and the inquiry form (secondary). No tap-to-call anywhere on the site.
 * Hidden on /hamed-mohamed: that page is the developer's own, and every
 * contact action on it belongs to him, not to the office.
 */
export default function MobileStickyBar() {
  const pathname = usePathname();
  if (pathname === "/hamed-mohamed") return null;
  return (
    <aside
      aria-label="شريط التواصل السريع"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-ink-950 border-t-2 border-brass-600 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
    >
      <div className="max-w-md mx-auto grid grid-cols-3 gap-2.5">
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-data tap flex items-center justify-center gap-2 py-3 px-3 bg-paper text-ink-950 font-bold text-xs focus:outline-none"
        >
          <WhatsAppIcon size={18} className="shrink-0" />
          <span>محادثة واتساب</span>
        </a>

        <a
          href="tel:+966546059533"
          className="font-data tap flex items-center justify-center gap-2 py-3 px-3 bg-white/[0.06] text-white border border-white/25 font-bold text-xs focus:outline-none"
        >
          <span>اتصال</span>
        </a>

        <Link prefetch={false}
          href="/#contact-form"
          className="font-data tap flex items-center justify-center gap-2 py-3 px-3 bg-white/[0.06] text-white border border-white/25 font-bold text-xs focus:outline-none"
        >
          <FileTextIcon size={16} className="shrink-0" />
          <span>طلب استشارة</span>
        </Link>
      </div>
    </aside>
  );
}
