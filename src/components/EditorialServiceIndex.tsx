"use client";

import React, { useState } from "react";
import { arNum } from "@/lib/utils";
import Link from "next/link";
import { ParallaxImg } from "@/components/Parallax";
import { getAllServices } from "@/data/servicesData";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { serviceLeadPhoto, categoryPhoto } from "@/data/photos";
import { ArrowLeftIcon, WhatsAppIcon, CheckIcon, PlusIcon, MinusIcon } from "@/components/Icons";

/**
 * The service index as an editorial image index: every row carries its
 * photograph, a display-size title and its category. The list is the
 * gallery. Rows still expand in place to the scope and documents dossier.
 */
export default function EditorialServiceIndex() {
  const services = getAllServices();
  const [expandedSlug, setExpandedSlug] = useState<string | null>(services[0].slug);

  const toggle = (slug: string) => {
    setExpandedSlug(expandedSlug === slug ? null : slug);
  };

  return (
    <div id="services-index" className="border-t-2 border-ink-900">
      {services.map((service, idx) => {
        const isExpanded = expandedSlug === service.slug;
        const numberStr = arNum((idx + 1).toString().padStart(2, "0"));
        const whatsappUrl = buildWhatsAppLink(service.whatsappMessage);
        const photo = serviceLeadPhoto[service.slug] || categoryPhoto[service.category];

        return (
          <div
            key={service.slug}
            className={`border-b border-line transition-colors duration-300 ${
              isExpanded ? "bg-white" : "hover:bg-white/70"
            }`}
          >
            {/* Row header */}
            <button
              type="button"
              onClick={() => toggle(service.slug)}
              className="group w-full py-5 sm:py-7 px-1 sm:px-2 flex items-center gap-4 sm:gap-7 text-right focus:outline-none"
              aria-expanded={isExpanded}
            >
              <span
                className={`display-num text-2xl sm:text-4xl shrink-0 w-10 sm:w-16 transition-colors duration-300 ${
                  isExpanded ? "text-brass-600" : "text-slate-300 group-hover:text-brass-500"
                }`}
              >
                {numberStr}
              </span>

              <span className="flex-1 min-w-0 space-y-2">
                <span className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="font-display text-[1.45rem] sm:text-[2.1rem] font-black text-ink-900 leading-[1.3]">
                    {service.title}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold text-slate-500 border border-line px-2 py-0.5">
                    {service.categoryName}
                  </span>
                </span>
                <span className="block text-[13px] sm:text-sm text-slate-500 line-clamp-2 sm:line-clamp-1 max-w-2xl leading-[1.85]">
                  {service.shortDescription}
                </span>
              </span>

              {photo && (
                <span className="relative hidden min-[420px]:block w-24 h-[4.2rem] sm:w-44 sm:h-28 lg:w-60 lg:h-36 shrink-0 overflow-hidden bg-ink-950 border border-line-strong">
                  <ParallaxImg
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(max-width: 640px) 96px, (max-width: 1024px) 176px, 240px"
                    className="absolute inset-0"
                    imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
                  />
                </span>
              )}

              <span
                className={`w-9 h-9 sm:w-11 sm:h-11 border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isExpanded
                    ? "bg-ink-900 text-brass-400 border-ink-900"
                    : "bg-white border-line text-slate-600 group-hover:border-brass-500"
                }`}
              >
                {isExpanded ? <MinusIcon size={16} /> : <PlusIcon size={16} />}
              </span>
            </button>

            {/* Expanded dossier */}
            <div
              className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 sm:px-6 pb-8 pt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-line">

                  <div className="lg:col-span-7 space-y-4 text-right">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-brass-700 block">
                        نطاق الخدمة الهندسية
                      </span>
                      <p className="text-sm text-slate-700 leading-[1.95]">
                        {service.problemIntro}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <span className="text-[13px] font-bold text-ink-900 block">ما يقدمه المكتب في هذه المعاملة:</span>
                      <div className="space-y-2">
                        {service.officeScope.slice(0, 3).map((item, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-[13px] text-slate-600">
                            <span className="w-5 h-5 bg-brass-500/12 flex items-center justify-center shrink-0 mt-0.5">
                              <CheckIcon size={12} className="text-brass-700" />
                            </span>
                            <span className="leading-relaxed">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-paper p-6 border border-line space-y-4 text-right">
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 block mb-1">المستندات الأولية المقترحة:</span>
                      <ul className="space-y-1.5 text-[13px] text-slate-600">
                        {service.preliminaryDocs.slice(0, 3).map((doc, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <CheckIcon size={14} className="shrink-0 mt-1" />
                            <span className="leading-relaxed">{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors text-center group"
                      >
                        <span>تفاصيل الخدمة</span>
                        <ArrowLeftIcon size={13} className="transition-transform group-hover:-translate-x-0.5" />
                      </Link>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold bg-white text-emerald-800 border border-emerald-700/30 hover:bg-emerald-50 transition-colors text-center"
                      >
                        <WhatsAppIcon size={15} />
                        <span>واتساب فوري</span>
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
