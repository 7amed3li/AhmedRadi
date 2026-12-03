"use client";

import React, { useState, useEffect } from "react";
import { arNum } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { officeConfig, buildWhatsAppLink } from "@/config/officeConfig";
import { getAllServices } from "@/data/servicesData";
import { photos } from "@/data/photos";
import { WhatsAppIcon, MapPinIcon, ClockIcon } from "@/components/Icons";
import { NajdiBand } from "@/components/Pattern";
import { ParallaxImg } from "@/components/Parallax";
import OfficeSeal from "@/components/OfficeSeal";
import AvailabilityStatus from "@/components/AvailabilityStatus";

/* The signature above the wordmark is set in Aref Ruqaa (the
   --font-ruqaa face loaded in the root layout) so the engineer's
   name reads as a hand signing his own letterhead. Ruqaa appears
   nowhere else except the margin notes. */

const footerLinkClass =
  "tap text-slate-400 transition-colors hover:text-white link-draw";

/* Official portals, each verified live before shipping:
   Balady and Najiz answer HTTP 200 directly; the Civil Defense site
   links out to Salamah itself, and the Real Estate Exchange is the
   Ministry of Justice portal (srem.moj.gov.sa). */
const platforms = [
  { name: "بلدي", url: "https://balady.gov.sa" },
  { name: "ناجز", url: "https://najiz.sa" },
  { name: "سلامة", url: "https://salamah.998.gov.sa" },
  { name: "الدفاع المدني", url: "https://998.gov.sa" },
  { name: "البورصة العقارية", url: "https://srem.moj.gov.sa" },
];

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);
  const services = getAllServices();
  const pathname = usePathname();
  /* Developer credit: one branded link, homepage only, name as the
     anchor, nofollow and UTM-tagged (per the credit-page research:
     sitewide keyword-rich footer links are a spam pattern, and an
     anonymous anchor builds no branded search). */
  const showDeveloperCredit = pathname === "/";

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative bg-ink-950 text-slate-300 pb-24 md:pb-10">
      {/* Photo band over the ink, drifting inside its frame */}
      <div className="relative h-36 sm:h-48 overflow-hidden">
        <ParallaxImg
          src={photos.facadeGlass.src}
          alt={photos.facadeGlass.alt}
          sizes="100vw"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-ink-950/55" />
      </div>
      <NajdiBand tone="rgba(176,141,70,0.55)" className="opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Oversized wordmark: the letterhead, signed and sealed */}
        <div className="border-b border-white/12 pb-8 flex items-end justify-between gap-6">
          <div>
            <p
              aria-hidden="true"
              className="font-hand text-brass-300 text-5xl sm:text-6xl leading-none -rotate-2 origin-bottom-right mb-4 select-none"
            >
              {officeConfig.engineerName}
            </p>
            <p className="font-display font-black text-white leading-none text-[clamp(3.2rem,9vw,7rem)]">
              {officeConfig.engineerName}
            </p>
            <p className="text-brass-400 font-semibold mt-3 text-sm sm:text-base">
              {officeConfig.engineerTitle} · {officeConfig.brandName}
            </p>
          </div>
          <OfficeSeal className="hidden sm:block w-28 h-28 lg:w-36 lg:h-36 shrink-0 text-brass-500/60 -rotate-[8deg] mb-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pt-10">

          {/* Col 1: Office Profile */}
          <div className="space-y-4 lg:col-span-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center shrink-0 bg-white/[0.05] ring-1 ring-white/15 p-1.5">
                <Image
                  src="/logo-clean.webp"
                  alt="شعار مكتب أحمد راضي للاستشارات الهندسية"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">
                  {officeConfig.engineerName}
                </h3>
                <p className="text-xs text-brass-400">
                  {officeConfig.engineerTitle}
                </p>
              </div>
            </div>

            <p className="text-[13px] text-slate-400 leading-[1.95] font-normal">
              مكتب هندسي يخدم جميع مناطق المملكة، يرشد الملاك والمستثمرين خطوة بخطوة في رخص البناء والتقارير المساحية والمخططات، بحسب الأنظمة وكود البناء السعودي.
            </p>

            {officeConfig.workingHours?.showHoursOnSite && (
              <div className="flex items-start gap-2 text-[13px] text-slate-400 pt-4 border-t border-white/10">
                <ClockIcon size={15} className="shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold">ساعات التواصل والاستفسار:</p>
                  <p>{officeConfig.workingHours.days} ({officeConfig.workingHours.hours})</p>
                  <AvailabilityStatus dark className="mt-2" />
                </div>
              </div>
            )}
          </div>

          {/* Col 2: The twelve services as a text index */}
          <div className="lg:col-span-4">
            <h4 className="font-data text-[13px] font-bold text-white mb-5 pb-2 border-b border-white/15">
              دليل الخدمات
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[13px]">
              {services.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}`} className={footerLinkClass}>
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Platforms, as a text list */}
          <div className="lg:col-span-2">
            <h4 className="font-data text-[13px] font-bold text-white mb-5 pb-2 border-b border-white/15">
              منصات التقديم
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              {platforms.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 bg-current opacity-70 shrink-0" />
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact, at scale */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="font-data text-[13px] font-bold text-white mb-5 pb-2 border-b border-white/15">
              قنوات التواصل المباشر
            </h4>

            <div className="space-y-3">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="tap block group"
              >
                <span className="flex items-center gap-2 text-[12px] text-slate-400 mb-1">
                  <WhatsAppIcon size={14} />
                  تواصل واتساب
                </span>
                <span className="display-num block text-[1.7rem] text-white group-hover:text-brass-300 transition-colors">
                  {officeConfig.phone.display}
                </span>
              </a>

              {officeConfig.location.city && (
                <div className="flex items-center gap-2 text-slate-400 p-1 text-[13px]">
                  <MapPinIcon size={15} className="shrink-0" />
                  <span>نطاق الخدمة: {officeConfig.location.city}</span>
                </div>
              )}
            </div>

            {officeConfig.verification.isVerifiedAndActive && officeConfig.verification.engineeringLicenseNumber && (
              <div className="p-3.5 bg-white/[0.04] border border-white/10 text-[13px] space-y-1">
                <span className="text-brass-400 font-bold block">بيانات الاعتماد والترخيص</span>
                <p className="text-slate-300">رقم الترخيص: {officeConfig.verification.engineeringLicenseNumber}</p>
                {officeConfig.verification.officialVerificationUrl && (
                  <a
                    href={officeConfig.verification.officialVerificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brass-400 underline hover:text-white inline-block mt-1"
                  >
                    تحقق عبر المنصة الرسمية
                  </a>
                )}
              </div>
            )}
          </div>

        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-6 border-t border-white/10 text-[13px] text-slate-400 space-y-3 font-normal">
          <p className="leading-[1.95] border-r-2 border-brass-600 pr-4">
            <strong>إشعار نظامي وشفافية: </strong>
            هذا الموقع يمثل مكتب {officeConfig.engineerName} للاستشارات الهندسية وهو كيان هندسي مهني مستقل وليس موقعاً تابعاً لوزارة البلديات والإسكان أو منصة بلدي أو أي جهة حكومية. جميع الرسوم والاشتراطات والمدد المذكورة تخضع للتنظيمات البلدية الرسمية السارية واكتمال المستندات وتُراجع دائماً من المصادر الحكومية المعتمدة وقت تقديم المعاملة.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 pt-2 text-xs">
            <p>
              جميع الحقوق محفوظة © {arNum(currentYear)} مكتب {officeConfig.engineerName} للاستشارات الهندسية.
            </p>
            <div className="flex items-center gap-4">
              {showDeveloperCredit && (
                <span>
                  طُوِّر هذا الموقع بواسطة{" "}
                  <Link
                    href="/hamed-mohamed?utm_source=ahmedradi&utm_medium=footer-credit&utm_campaign=developer-credit"
                    rel="nofollow"
                    className="tap hover:text-slate-200 transition-colors"
                  >
                    حامد محمد
                  </Link>
                </span>
              )}
              <Link href="/services" className="tap hover:text-slate-200 transition-colors">
                دليل الخدمات
              </Link>
              <a href="/#contact-form" className="tap hover:text-slate-200 transition-colors">
                سياسة الاستخدام والاستشارة
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
