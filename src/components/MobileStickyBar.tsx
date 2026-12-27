"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { WhatsAppIcon, FileTextIcon } from "@/components/Icons";
import ContactFormLink from "@/components/ContactFormLink";

/**
 * Mobile quick-contact bar. The office number is WhatsApp only, so the
 * bar carries exactly two actions: the WhatsApp conversation (primary)
 * and the inquiry form (secondary). No tap-to-call anywhere on the site.
 * Hidden on /hamed-mohamed: that page is the developer's own, and every
 * contact action on it belongs to him, not to the office.
 *
 * On a service page the WhatsApp prefill names that service, so the
 * first message already says what the visitor was reading. Titles
 * mirror servicesData; the full data file stays out of this client
 * component because the bar ships in the layout on every page.
 */
const SERVICE_TITLES: Record<string, string> = {
  "building-license": "إصدار رخصة بناء",
  "land-fencing-license": "إصدار رخصة تسوير أرض فضاء",
  "renew-building-license": "تجديد رخص البناء",
  "modify-building-license": "تعديل رخص البناء",
  "occupancy-certificate": "إصدار شهادة إتمام بناء أو شهادة إشغال",
  "residential-to-commercial": "تحويل رخصة من سكني إلى سكني تجاري",
  "correct-building-status": "تصحيح وضع المباني القائمة",
  "cadastral-report": "إصدار قرار مساحي وتقرير مساحي",
  "deed-update": "تحديث الصكوك الورقية",
  "civil-defense-services": "ترخيص سلامة الدفاع المدني",
  "land-surveying": "خدمات الرفع المساحي بمختلف أنواعها",
  "survey-benchmarks": "الركائز المساحية",
};

export default function MobileStickyBar() {
  const pathname = usePathname();
  if (pathname === "/hamed-mohamed") return null;
  const serviceSlug = pathname?.match(/^\/services\/([^/]+)\/?$/)?.[1];
  const serviceTitle = serviceSlug ? SERVICE_TITLES[serviceSlug] : undefined;
  const whatsappLink = serviceTitle
    ? buildWhatsAppLink(
        `السلام عليكم مهندس أحمد، أود الاستفسار عن خدمة «${serviceTitle}».`
      )
    : buildWhatsAppLink();
  return (
    <aside
      aria-label="شريط التواصل السريع"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-ink-950 border-t-2 border-brass-600 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
    >
      <div className="max-w-md mx-auto grid grid-cols-3 gap-2.5">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="font-data tap flex items-center justify-center gap-2 py-3 px-3 bg-paper text-ink-950 font-bold text-xs focus:outline-none"
        >
          <WhatsAppIcon size={18} className="shrink-0" />
          <span>محادثة واتساب</span>
        </a>

        <a
          href="tel:+966546525091"
          className="font-data tap flex items-center justify-center gap-2 py-3 px-3 bg-white/[0.06] text-white border border-white/25 font-bold text-xs focus:outline-none"
        >
          <span>اتصال</span>
        </a>

        <ContactFormLink className="font-data tap flex items-center justify-center gap-2 py-3 px-3 bg-white/[0.06] text-white border border-white/25 font-bold text-xs focus:outline-none">
          <FileTextIcon size={16} className="shrink-0" />
          <span>طلب استشارة</span>
        </ContactFormLink>
      </div>
    </aside>
  );
}
