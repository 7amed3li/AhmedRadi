"use client";

import React, { useEffect, useMemo, useState } from "react";
import { arNum } from "@/lib/utils";
import Link from "next/link";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { propertyCases } from "@/components/PropertyFinder";
import { CheckIcon, PrinterIcon, WhatsAppIcon, ArrowLeftIcon } from "@/components/Icons";

/**
 * Document checklist generator: pick a service (and optionally a
 * property state from the wizard), get that service's own preliminary
 * documents as a working checklist you can tick off, print, or send to
 * the office over WhatsApp. Every line comes from servicesData; the
 * tool adds no text of its own beyond functional labels.
 */
export interface ChecklistService {
  slug: string;
  title: string;
  whatsappMessage: string;
  preliminaryDocs: string[];
}

export default function ChecklistGenerator({
  services,
}: {
  services: ChecklistService[];
}) {
  const [slug, setSlug] = useState(services[0].slug);
  const [caseId, setCaseId] = useState("");
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const service = services.find((x) => x.slug === slug) ?? services[0];
  const docs = service.preliminaryDocs;
  const doneCount = docs.filter((_, i) => checked[i]).length;

  const pickService = (next: string) => {
    setSlug(next);
    setChecked({});
  };

  const pickCase = (id: string) => {
    setCaseId(id);
    const found = propertyCases.find((c) => c.id === id);
    if (found) pickService(found.slug);
  };

  /* Arriving from the wizard's result view pre-selects its service. */
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("service");
    if (s && services.some((x) => x.slug === s)) pickService(s);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const whatsappText = useMemo(() => {
    const lines = docs.map((d, i) => `${checked[i] ? "✔" : "○"} ${d}`);
    return `${service.whatsappMessage}\n\nقائمة المستندات الأولية لخدمة ${service.title}:\n${lines.join("\n")}`;
  }, [docs, checked, service]);

  return (
    <div className="print-area bg-white border border-line-strong text-right">
      <div className="border-b-2 border-ink-900 p-5 sm:p-8 pb-5">
        <span className="text-[13px] font-semibold text-brass-700 block mb-1.5">
          أداة تجهيز المستندات
        </span>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-ink-900 leading-snug">
          قائمة تجهيز مستندات المعاملة
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed mt-2">
          اختر الخدمة، وعلّم على المستندات التي جهزتها، ثم اطبع القائمة أو أرسلها إلى المكتب عبر واتساب.
        </p>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        <div className="no-print grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-[12px] font-bold text-slate-600 block mb-1.5">الخدمة</span>
            <select
              value={slug}
              onChange={(e) => {
                setCaseId("");
                pickService(e.target.value);
              }}
              className="w-full bg-paper border border-line-strong px-3.5 py-3 text-sm font-bold text-ink-900 focus:outline-none focus:border-brass-600"
            >
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-[12px] font-bold text-slate-600 block mb-1.5">حالة العقار (اختياري)</span>
            <select
              value={caseId}
              onChange={(e) => pickCase(e.target.value)}
              className="w-full bg-paper border border-line-strong px-3.5 py-3 text-sm font-bold text-ink-900 focus:outline-none focus:border-brass-600"
            >
              <option value="">بدون تحديد حالة</option>
              {propertyCases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.situation}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <h4 className="font-display text-lg sm:text-xl font-black text-ink-900">
            {service.title}
          </h4>
          <span className="text-[12px] font-bold text-brass-700 tnum" role="status">
            جهزت {arNum(doneCount)} من {arNum(docs.length)}
          </span>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {docs.map((doc, i) => {
            const isChecked = !!checked[i];
            return (
              <li key={i}>
                <label
                  className={`flex items-start gap-3 py-3.5 px-2 cursor-pointer transition-colors ${
                    isChecked ? "bg-brass-50/70" : "hover:bg-paper"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) =>
                      setChecked((prev) => ({ ...prev, [i]: e.target.checked }))
                    }
                    className="no-print mt-1 w-5 h-5 shrink-0 accent-[#9a7a33] cursor-pointer"
                  />
                  <span
                    className={`text-sm leading-[1.9] ${
                      isChecked ? "text-slate-400 line-through decoration-brass-600/60" : "text-slate-700"
                    }`}
                  >
                    {doc}
                  </span>
                  {isChecked && (
                    <CheckIcon size={15} className="shrink-0 mt-1.5 print:hidden" />
                  )}
                </label>
              </li>
            );
          })}
        </ul>

        <p className="hidden print:block text-[12px] text-slate-500 leading-relaxed">
          {service.title} · مكتب أحمد راضي للاستشارات الهندسية والمساحية
        </p>

        <div className="no-print flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() => window.print()}
            className="tap inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
          >
            <PrinterIcon size={16} />
            <span>اطبع القائمة</span>
          </button>
          <a
            href={buildWhatsAppLink(whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="tap inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold bg-white text-emerald-800 border border-emerald-700/30 hover:bg-emerald-50 transition-colors"
          >
            <WhatsAppIcon size={16} />
            <span>أرسل القائمة إلى المكتب واتساب</span>
          </a>
          <Link prefetch={false}
            href={`/services/${service.slug}`}
            className="tap inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold text-ink-900 hover:text-brass-700 transition-colors group"
          >
            <span>تفاصيل الخدمة واشتراطاتها</span>
            <ArrowLeftIcon size={13} className="transition-transform group-hover:-translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
