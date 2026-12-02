"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { getServiceBySlug } from "@/data/servicesData";
import { photos, type SitePhoto } from "@/data/photos";
import { ParallaxImg } from "@/components/Parallax";
import { ArrowLeftIcon, WhatsAppIcon, CheckIcon, BuildingIcon, RulerIcon, FileTextIcon, ShieldCheckIcon } from "@/components/Icons";

interface PropertyCase {
  id: string;
  situation: string;
  recommendedService: string;
  slug: string;
  summary: string;
  firstStep: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  /** The graded photograph that carries this state. */
  photo: SitePhoto;
}

/** The wizard's six property states and the service each one maps to.
 *  Exported so the checklist tool offers the same states. */
export const propertyCases: PropertyCase[] = [
    {
      id: "vacant-build",
      situation: "أرض فضاء وأرغب في بدء البناء",
      recommendedService: "إصدار رخصة بناء + تقرير مساحي",
      slug: "building-license",
      summary: "يلزم إصدار تقرير مساحي معتمد أولاً، ثم إعداد المخططات الهندسية المعمارية والإنشائية ومطابقة كود البناء السعودي.",
      firstStep: "إرسال صورة الصك الإلكتروني لإصدار التقرير المساحي وبدء التصميم.",
      icon: BuildingIcon,
      photo: photos.excavatorDesert,
    },
    {
      id: "vacant-fence",
      situation: "أرض فضاء ملزمة بالتسوير تجنباً للغرامات",
      recommendedService: "إصدار رخصة تسوير أرض فضاء + تثبيت ركائز",
      slug: "land-fencing-license",
      summary: "تسوير الأرض بنموذج الأمانة المعتمد مع تحديد وتثبيت زوايا الأرض لمنع أي تعدي على الشارع أو الجيران.",
      firstStep: "تحديد موقع الأرض والتحقق من وقوعها ضمن المحاور الملزمة للأمانة.",
      icon: RulerIcon,
      photo: photos.compoundAerial,
    },
    {
      id: "expired-license",
      situation: "مبنى متوقف ورخصة البناء منتهية",
      recommendedService: "تجديد رخص البناء",
      slug: "renew-building-license",
      summary: "معاينة نسبة الإنجاز على أرض الواقع ورفع طلب تمديد أو تجديد صلاحية الرخصة لاستكمال التشطيبات نظامياً.",
      firstStep: "تزويد المكتب بنسخة من رخصة البناء السابقة وصور حديثة للمبنى.",
      icon: FileTextIcon,
      photo: photos.siteRebar,
    },
    {
      id: "completed-electric",
      situation: "مبنى مكتمل وأرغب بإطلاق التيار الكهربائي",
      recommendedService: "إصدار شهادة إتمام بناء (شهادة إشغال)",
      slug: "occupancy-certificate",
      summary: "الكشف الميداني والتأكد من مطابقة الواجهات والارتدادات والعزل الحراري لإشعار شركة الكهرباء.",
      firstStep: "توفير رخصة البناء وشهادة تركيب العزل المعتمدة من شركة الكهرباء.",
      icon: ShieldCheckIcon,
      photo: photos.villaDay,
    },
    {
      id: "paper-deed",
      situation: "صك ورقي قديم أحتاج تحويله إلكترونياً",
      recommendedService: "تحديث الصكوك الورقية + رفع مساحي",
      slug: "deed-update",
      summary: "إجراء الرفع المساحي الميداني لمطابقة أطوال وحدود الصك بالواقع واستخراج التقرير المساحي المعتمد للبورصة العقارية.",
      firstStep: "إرسال صورة واضحة للصك الورقي القديم من الوجهين وموقع الأرض.",
      icon: FileTextIcon,
      photo: photos.signing,
    },
    {
      id: "unlicensed-building",
      situation: "مبنى قائم قديم بدون رخصة أو فيه زيادة مساحات",
      recommendedService: "تصحيح وضع المباني القائمة",
      slug: "correct-building-status",
      summary: "إجراء الفحص الإنشائي ورفع المخططات للواقع المنفذ وإعداد تقرير السلامة الإنشائية لتسوية وضعه لدى الأمانة.",
      firstStep: "معاينة المبنى وفحص السلامة الإنشائية وعدم تعديه على خطوط التنظيم.",
      icon: BuildingIcon,
      photo: photos.villaDusk,
    },
];

/**
 * Guided consultation: one question, answered with photographs.
 * Picking a state card marks it, then the panel turns into the
 * «المسار الفني» document for that state. No checkboxes, no fake
 * steps; a real back control returns to the question.
 */
export default function PropertyFinder() {
  const cases = propertyCases;
  const reduce = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const selectedCase = cases.find((c) => c.id === selectedId) ?? null;
  const matchedService = selectedCase ? getServiceBySlug(selectedCase.slug) : undefined;

  const pick = (c: PropertyCase) => {
    setSelectedId(c.id);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setShowResult(true), reduce ? 60 : 340);
  };

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setShowResult(false);
    setSelectedId(null);
  };

  const fade = {
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -12 },
    transition: { duration: reduce ? 0.12 : 0.3, ease: "easeOut" as const },
  };

  return (
    <div className="relative bg-white border border-line-strong border-t-4 border-t-brass-500 p-5 sm:p-8 lg:p-12 space-y-6 sm:space-y-8">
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

      <AnimatePresence mode="wait" initial={false}>
        {!showResult || !selectedCase ? (
          <motion.div key="question" {...fade}>
            <p className="text-[13px] font-bold text-ink-900 mb-4">اختر حالة عقارك</p>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {cases.map((c) => {
                const isSelected = c.id === selectedId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => pick(c)}
                    aria-pressed={isSelected}
                    className={`tap group relative overflow-hidden border text-right focus:outline-none aspect-[4/3] sm:aspect-[16/10] bg-ink-950 ${
                      isSelected
                        ? "border-brass-500 shadow-[0_0_0_2px_var(--color-brass-500)]"
                        : "border-ink-900"
                    }`}
                  >
                    <ParallaxImg
                      src={c.photo.src}
                      alt={c.photo.alt}
                      sizes="(max-width: 1024px) 50vw, 30vw"
                      className="absolute inset-0"
                      imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-ink-950/85 text-white text-[12.5px] sm:text-sm font-bold px-3 py-2.5 leading-snug">
                      {c.situation}
                    </span>
                    {isSelected && (
                      <span className="absolute top-2.5 left-2.5 w-6 h-6 bg-brass-500 text-ink-950 flex items-center justify-center shadow">
                        <CheckIcon size={13} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div key="result" {...fade}>
            <div className="relative bg-paper border border-line-strong text-right">
              {/* The chosen state's photograph heads the document */}
              <div className="relative h-36 sm:h-48 overflow-hidden border-b border-line-strong">
                <ParallaxImg
                  src={selectedCase.photo.src}
                  alt={selectedCase.photo.alt}
                  sizes="100vw"
                  className="absolute inset-0"
                />
                <span className="absolute bottom-3 right-4 sm:right-6 bg-paper/95 text-ink-900 text-[12px] font-bold px-3 py-1.5">
                  المسار الفني
                </span>
                <span className="absolute bottom-3 left-4 sm:left-6 bg-ink-950/85 text-white text-[12px] font-semibold px-3 py-1.5 leading-snug max-w-[55%]">
                  {selectedCase.situation}
                </span>
              </div>

              <div className="p-4 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 border-b border-line pb-4">
                  <div>
                    <span className="text-xs text-slate-400 block">الخدمة الهندسية الموصى بها:</span>
                    <h4 className="text-base sm:text-xl font-bold text-ink-900 mt-1 leading-snug">
                      {selectedCase.recommendedService}
                    </h4>
                  </div>
                  <Link
                    href={`/services/${selectedCase.slug}`}
                    className="tap inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors w-full sm:w-auto shrink-0 group"
                  >
                    <span>صفحة تفاصيل الخدمة</span>
                    <ArrowLeftIcon size={13} className="text-brass-400 transition-transform group-hover:-translate-x-1" />
                  </Link>
                </div>

                <p className="text-sm text-slate-600 leading-[1.9]">
                  {selectedCase.summary}
                </p>

                {matchedService && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-line bg-white p-4">
                      <span className="text-[12px] font-bold text-brass-700 block mb-2.5">
                        المستندات الأولية المطلوبة
                      </span>
                      <ul className="space-y-2">
                        {matchedService.preliminaryDocs.slice(0, 3).map((doc, i) => (
                          <li key={i} className="flex items-start gap-2 text-[13px] text-slate-600 leading-relaxed">
                            <CheckIcon size={13} className="text-brass-700 shrink-0 mt-1" />
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[12px] text-slate-400 mt-3">
                        إجمالي المستندات الأولية: {matchedService.preliminaryDocs.length}
                      </p>
                      <Link
                        href={`/#checklist?service=${selectedCase.slug}`}
                        className="tap inline-flex items-center gap-1.5 mt-2 text-[12px] font-bold text-ink-900 hover:text-brass-700 transition-colors group"
                      >
                        <span>افتح قائمة التجهيز الكاملة</span>
                        <ArrowLeftIcon size={12} className="text-brass-600 transition-transform group-hover:-translate-x-0.5" />
                      </Link>
                    </div>

                    {matchedService.processSteps[0] && (
                      <div className="border border-line bg-white p-4">
                        <span className="text-[12px] font-bold text-brass-700 block mb-2.5">
                          أول خطوة في المعاملة
                        </span>
                        <p className="text-[13.5px] font-bold text-ink-900 leading-relaxed">
                          {matchedService.processSteps[0].title}
                        </p>
                        <p className="text-[13px] text-slate-600 leading-[1.9] mt-1.5">
                          {matchedService.processSteps[0].description}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="p-4 bg-brass-50 border-r-2 border-brass-600 flex items-start gap-2.5 text-[13px] text-slate-700 leading-relaxed">
                  <span className="w-6 h-6 bg-brass-500/15 flex items-center justify-center shrink-0">
                    <CheckIcon size={13} className="text-brass-700" />
                  </span>
                  <div>
                    <strong className="text-ink-900 font-semibold">الخطوة الأولى المقترحة: </strong>
                    <span>{selectedCase.firstStep}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppLink(matchedService?.whatsappMessage ?? `السلام عليكم مهندس أحمد، لدي حالة: (${selectedCase.situation}) وأرغب في استشارة عن ${selectedCase.recommendedService}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
                  >
                    <WhatsAppIcon size={16} className="text-brass-400" />
                    <span>بدء المحادثة عن هذه الحالة عبر واتساب</span>
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="tap inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-bold bg-white text-ink-900 border border-line-strong hover:bg-mist transition-colors"
                  >
                    <ArrowLeftIcon size={15} className="text-brass-600 rotate-180" />
                    <span>تغيير الحالة</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
