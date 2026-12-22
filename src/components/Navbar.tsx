"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { officeConfig, buildWhatsAppLink } from "@/config/officeConfig";
import { WhatsAppIcon, MenuIcon, CloseIcon, ArrowLeftIcon } from "@/components/Icons";
import SiteSearch from "@/components/SiteSearch";
import ContactFormLink from "@/components/ContactFormLink";

const navLinkClass =
  "relative py-1.5 text-slate-600 transition-colors hover:text-ink-900 after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-0 after:bg-brass-600 after:transition-all after:duration-300 hover:after:w-full focus:outline-none";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper text-slate-900 border-b border-line">
      {/* Reading progress: a thin brass rule riding the header's foot,
          on every page of the site. */}
      <span
        aria-hidden="true"
        className="scroll-progress absolute bottom-0 right-0 h-[2px] w-full bg-brass-600 z-10"
      />
      <div className="h-[3px] bg-ink-900" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[4.5rem]">

          {/* Logo & Brand Identity */}
          <Link prefetch={false} href="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center bg-white ring-1 ring-line p-1.5">
              <Image
                src="/logo-clean.webp"
                alt="شعار أحمد راضي للاستشارات الهندسية"
                width={48}
                height={48}
                className="object-contain w-full h-full"
                priority
              />
            </div>
            <div className="flex flex-col text-right">
              <span className="font-display font-extrabold text-base sm:text-lg text-ink-900 leading-none">
                أحمد راضي
              </span>
              <span className="text-[11px] sm:text-xs text-slate-600 font-normal mt-1">
                استشارات هندسية ومساحية
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[13px] font-bold">
            <Link prefetch={false} href="/" className={`${navLinkClass} text-ink-900`}>
              الرئيسية
            </Link>
            <Link prefetch={false} href="/#services-index" className={navLinkClass}>
              الخدمات الهندسية
            </Link>
            <Link prefetch={false} href="/#property-finder" className={navLinkClass}>
              مساعد العقار
            </Link>
            <Link prefetch={false} href="/#process" className={navLinkClass}>
              آلية العمل
            </Link>
            <Link prefetch={false} href="/#trust" className={navLinkClass}>
              المعايير والاشتراطات
            </Link>
            <Link prefetch={false} href="/#faq" className={navLinkClass}>
              الأسئلة الشائعة
            </Link>
            <Link prefetch={false} href="/hamed-mohamed" className={navLinkClass}>
              المبرمج والمصمم
            </Link>
          </nav>

          {/* Search + Prominent Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <SiteSearch />
            <ContactFormLink className="font-data tap inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors group">
              <span>اطلب استشارة</span>
              <ArrowLeftIcon size={13} className="transition-transform group-hover:-translate-x-1" />
            </ContactFormLink>
          </div>

          {/* Mobile Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="sm:hidden">
              <SiteSearch />
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="tap h-11 w-11 inline-flex items-center justify-center text-slate-700 hover:text-slate-900 hover:bg-mist transition-colors focus:outline-none"
              aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden border-t border-line bg-paper px-4 pt-2 pb-6 animate-slide-in">
          <nav className="flex flex-col text-sm font-bold text-slate-700 text-right divide-y divide-line">
            <Link prefetch={false} href="/" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-ink-900 transition-colors">
              الرئيسية
            </Link>
            <Link prefetch={false} href="/#services-index" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-ink-900 transition-colors">
              الخدمات الهندسية
            </Link>
            <Link prefetch={false} href="/#property-finder" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-ink-900 transition-colors">
              مساعد حالة العقار
            </Link>
            <Link prefetch={false} href="/#process" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-ink-900 transition-colors">
              آلية العمل
            </Link>
            <Link prefetch={false} href="/#trust" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-ink-900 transition-colors">
              المعايير المهنية
            </Link>
            <Link prefetch={false} href="/#faq" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-ink-900 transition-colors">
              الأسئلة الشائعة
            </Link>
            <Link prefetch={false} href="/hamed-mohamed" onClick={() => setMobileMenuOpen(false)} className="py-3 hover:text-ink-900 transition-colors">
              المبرمج والمصمم
            </Link>
          </nav>

          <div className="pt-4 flex flex-col gap-2">
            <ContactFormLink
              onClick={() => setMobileMenuOpen(false)}
              className="font-data w-full py-3 text-center text-xs font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
            >
              اطلب استشارة المعاملة
            </ContactFormLink>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 text-center text-xs font-bold bg-white text-emerald-800 border border-emerald-700/30 flex items-center justify-center gap-2"
            >
              <WhatsAppIcon size={16} />
              <span>محادثة واتساب مباشرة</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
