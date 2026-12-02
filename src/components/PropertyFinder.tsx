"use client";

import React, { useState } from "react";
import Link from "next/link";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { ArrowLeftIcon, WhatsAppIcon, CheckIcon, BuildingIcon, RulerIcon, FileTextIcon, ShieldCheckIcon } from "@/components/Icons";

interface PropertyCase {
  id: string;
  situation: string;
  recommendedService: string;
  slug: string;
  summary: string;
  firstStep: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export default function PropertyFinder() {
  const cases: PropertyCase[] = [
    {
      id: "vacant-build",
      situation: "أرض فضاء وأرغب في بدء البناء",
      recommendedService: "إصدار رخصة بناء + تقرير مساحي",
      slug: "building-license",
      summary: "يلزم إصدار تقرير مساحي معتمد أولاً، ثم إعداد المخططات الهندسية المعمارية والإنشائية ومطابقة كود البناء السعودي.",
      firstStep: "إرسال صورة الصك الإلكتروني لإصدار التقرير المساحي وبدء التصميم.",
      icon: BuildingIcon,
    },
    {
      id: "vacant-fence",
      situation: "أرض فضاء ملزمة بالتسوير تجنباً للغرامات",
      recommendedService: "إصدار رخصة تسوير أرض فضاء + تثبيت ركائز",
      slug: "land-fencing-license",
      summary: "تسوير الأرض بنموذج الأمانة المعتمد مع تحديد وتثبيت زوايا الأرض لمنع أي تعدي على الشارع أو الجيران.",
      firstStep: "تحديد موقع الأرض والتحقق من وقوعها ضمن المحاور الملزمة للأمانة.",
      icon: RulerIcon,
    },
    {
      id: "expired-license",
      situation: "مبنى متوقف ورخصة البناء منتهية",
      recommendedService: "تجديد رخص البناء",
      slug: "renew-building-license",
      summary: "معاينة نسبة الإنجاز على أرض الواقع ورفع طلب تمديد أو تجديد صلاحية الرخصة لاستكمال التشطيبات نظامياً.",
      firstStep: "تزويد المكتب بنسخة من رخصة البناء السابقة وصور حديثة للمبنى.",
      icon: FileTextIcon,
    },
    {
      id: "completed-electric",
      situation: "مبنى مكتمل وأرغب بإطلاق التيار الكهربائي",
      recommendedService: "إصدار شهادة إتمام بناء (شهادة إشغال)",
      slug: "occupancy-certificate",
      summary: "الكشف الميداني والتأكد من مطابقة الواجهات والارتدادات والعزل الحراري لإشعار شركة الكهرباء.",
      firstStep: "توفير رخصة البناء وشهادة تركيب العزل المعتمدة من شركة الكهرباء.",
      icon: ShieldCheckIcon,
    },
    {
      id: "paper-deed",
      situation: "صك ورقي قديم أحتاج تحويله إلكترونياً",
      recommendedService: "تحديث الصكوك الورقية + رفع مساحي",
      slug: "deed-update",
      summary: "إجراء الرفع المساحي الميداني لمطابقة أطوال وحدود الصك بالواقع واستخراج التقرير المساحي المعتمد للبورصة العقارية.",
      firstStep: "إرسال صورة واضحة للصك الورقي القديم من الوجهين وموقع الأرض.",
      icon: FileTextIcon,
    },
    {
      id: "unlicensed-building",
      situation: "مبنى قائم قديم بدون رخصة أو فيه زيادة مساحات",
      recommendedService: "تصحيح وضع المباني القائمة",
      slug: "correct-building-status",
      summary: "إجراء الفحص الإنشائي ورفع المخططات للواقع المنفذ وإعداد تقرير السلامة الإنشائية لتسوية وضعه لدى الأمانة.",
      firstStep: "معاينة المبنى وفحص السلامة الإنشائية وعدم تعديه على خطوط التنظيم.",
      icon: BuildingIcon,
    },
  ];

  const [selectedCase, setSelectedCase] = useState(cases[0]);

  return (
    <div className="relative bg-white border border-line-strong p-5 sm:p-8 lg:p-12 space-y-6 sm:space-y-8">
      <div className="relative max-w-2xl text-right border-b-2 border-ink-900 pb-5">
        <span className="text-[13px] font-semibold text-brass-700 block mb-1.5">
          مساعد توجيه المعاملة الهندسية
        </span>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-ink-900 leading-snug">
          حدد حالة عقارك لمعرفة المسار الفني الصحيح
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed mt-2">
          اختر الوضع الحالي لعقارك ليظهر لك المسار الهندسي والخطوة الأولى للتنفيذ.
        </p>
      </div>

      {/* Situation Selector: ruled register rows */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line">
        {cases.map((c) => {
          const isSelected = c.id === selectedCase.id;
          const Icon = c.icon;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCase(c)}
              className={`p-4 text-right transition-colors duration-200 text-sm font-bold flex items-center justify-between gap-3 focus:outline-none ${
                isSelected
                  ? "bg-ink-900 text-white"
                  : "bg-white text-slate-800 hover:bg-paper"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`w-9 h-9 flex items-center justify-center shrink-0 ${
                  isSelected ? "bg-brass-500 text-ink-950" : "bg-mist text-slate-600"
                }`}>
                  <Icon size={16} />
                </span>
                <span className="leading-snug text-[13px] sm:text-sm font-semibold">{c.situation}</span>
              </div>
              <span className={`w-5 h-5 border flex items-center justify-center shrink-0 ${
                isSelected ? "border-brass-500 bg-brass-500 text-ink-950" : "border-line-strong text-transparent"
              }`}>
                <CheckIcon size={11} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Result: a document block */}
      <div key={selectedCase.id} className="relative bg-paper border border-line p-4 sm:p-7 space-y-4 text-right animate-slide-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 border-b border-line pb-4">
          <div>
            <span className="text-xs text-slate-400 block">الخدمة الهندسية الموصى بها:</span>
            <h4 className="text-base sm:text-xl font-bold text-ink-900 mt-1 leading-snug">
              {selectedCase.recommendedService}
            </h4>
          </div>
          <Link
            href={`/services/${selectedCase.slug}`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors w-full sm:w-auto shrink-0 group"
          >
            <span>صفحة تفاصيل الخدمة</span>
            <ArrowLeftIcon size={13} className="text-brass-400 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        <p className="text-sm text-slate-600 leading-[1.9]">
          {selectedCase.summary}
        </p>

        <div className="p-4 bg-brass-50 border-r-2 border-brass-600 flex items-start gap-2.5 text-[13px] text-slate-700 leading-relaxed">
          <span className="w-6 h-6 bg-brass-500/15 flex items-center justify-center shrink-0">
            <CheckIcon size={13} className="text-brass-700" />
          </span>
          <div>
            <strong className="text-ink-900 font-semibold">الخطوة الأولى المقترحة: </strong>
            <span>{selectedCase.firstStep}</span>
          </div>
        </div>

        <div className="pt-2">
          <a
            href={buildWhatsAppLink(`السلام عليكم مهندس أحمد، لدي حالة: (${selectedCase.situation}) وأرغب في استشارة عن ${selectedCase.recommendedService}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
          >
            <WhatsAppIcon size={16} className="text-brass-400" />
            <span>بدء المحادثة عن هذه الحالة عبر واتساب</span>
          </a>
        </div>
      </div>

    </div>
  );
}
