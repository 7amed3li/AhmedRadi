"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { photos, type SitePhoto } from "@/data/photos";
import {
  ArrowLeftIcon,
  WhatsAppIcon,
  CheckIcon,
  PauseIcon,
  PlayIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  BadgeCheckIcon,
} from "@/components/Icons";

interface CarouselCard {
  id: string;
  category: string;
  title: string;
  description: string;
  firstStep: string;
  slug: string;
  badge: string;
  photo: SitePhoto;
}

export default function AutoServiceCarousel() {
  const reduce = useReducedMotion();
  const cards: CarouselCard[] = [
    {
      id: "building",
      category: "رخص البناء والتسوير",
      title: "إصدار وتدقيق رخص البناء وفق كود البناء السعودي",
      description: "إعداد وتدقيق المخططات الهندسية المتكاملة (معماري، إنشائي، كهروميكانيك) ومتابعة الرفع والاعتماد عبر منصة بلدي.",
      firstStep: "صورة الصك الإلكتروني المحدث والتقرير المساحي للأرض.",
      slug: "building-license",
      badge: "كود SBC معتمد",
      photo: photos.siteCranes,
    },
    {
      id: "surveying",
      category: "المساحة والتقارير",
      title: "إصدار تقرير مساحي معتمد ورفع طبوغرافي دقيق",
      description: "رفع إحداثيات ومناسيب الأرض بأحدث أجهزة RTK ومحطات الرصد وتوثيق الحدود بدقة متناهية بالمليمتر.",
      firstStep: "صك إلكتروني وتفويض المكتب الهندسي عبر منصة بلدي.",
      slug: "cadastral-report",
      badge: "دقة RTK ±2mm",
      photo: photos.compoundAerial,
    },
    {
      id: "fencing",
      category: "رخص البناء والتسوير",
      title: "إصدار رخص تسوير الأراضي الفضاء وتجنب الغرامات",
      description: "إعداد مخططات التسوير البلدية والواجهات المعتمدة للأراضي الواقعة على الشوارع والمحاور الملزمة نظامياً.",
      firstStep: "التحقق من وقوع الأرض ضمن المحاور المحددة في منطقتك.",
      slug: "land-fencing-license",
      badge: "حماية وتجنب غرامات",
      photo: photos.siteRebar,
    },
    {
      id: "occupancy",
      category: "الإشغال والسلامة",
      title: "شهادات إتمام البناء والكشف لإطلاق التيار الكهربائي",
      description: "معاينة المبنى المنفذ ميدانياً ومطابقة الواجهات والارتدادات وتدقيق شهادات العزل الحراري لاعتماد شهادة الإشغال.",
      firstStep: "رخصة البناء السارية وشهادة تركيب العزل المعتمدة.",
      slug: "occupancy-certificate",
      badge: "إطلاق الكهرباء فوراً",
      photo: photos.villaDusk,
    },
    {
      id: "deeds",
      category: "المساحة والتقارير والصكوك",
      title: "المطابقة المساحية لتحديث الصكوك الورقية القديمة",
      description: "إجراء المسح الميداني لمطابقة الأبعاد والأطوال بالواقع وإصدار التقرير المساحي للبورصة العقارية وبوابة ناجز.",
      firstStep: "صورة واضحة من الصك الورقي القديم من الوجهين.",
      slug: "deed-update",
      badge: "ناجز والبورصة العقارية",
      photo: photos.signing,
    },
    {
      id: "correction",
      category: "التعديل والتصحيح",
      title: "تصحيح وضع المباني القائمة وفحص السلامة الإنشائية",
      description: "فحص المبنى القائم وعمل رفع معماري وإنشائي دقيق لتسوية وضعه النظامي لدى الأمانة والبلدية.",
      firstStep: "معاينة المبنى والتأكد من السلامة الإنشائية وخطوط التنظيم.",
      slug: "correct-building-status",
      badge: "تسوية نظامية",
      photo: photos.siteCranes,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 3000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex]);

  const activeCard = cards[currentIndex];

  return (
    <div
      className="bg-white border border-line-strong p-6 sm:p-10 relative"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Header with autoplay indicator & controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink-900 pb-5 mb-8">
        <div className="text-right">
          <span className="text-[13px] font-bold text-brass-700 block">
            استعراض الخدمات التفاعلي (متحرك تلقائياً)
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-ink-900 mt-1.5">
            أبرز الخدمات الهندسية والمساحية في منصة بلدي
          </h3>
        </div>

        {/* Controls: Next / Prev / Play-Pause */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 bg-mist hover:bg-paper-deep transition-colors"
            title={isPlaying ? "إيقاف الحركة مؤقتاً" : "تشغيل الحركة التلقائية"}
          >
            {isPlaying ? <PauseIcon size={13} /> : <PlayIcon size={13} />}
            <span>{isPlaying ? "إيقاف مؤقت" : "تشغيل تلقائي"}</span>
          </button>

          <button
            type="button"
            onClick={prevSlide}
            className="w-9 h-9 border border-line-strong flex items-center justify-center text-slate-700 hover:bg-ink-900 hover:border-ink-900 hover:text-white transition-colors"
            aria-label="السابق"
          >
            <ChevronRightIcon size={16} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="w-9 h-9 border border-line-strong flex items-center justify-center text-slate-700 hover:bg-ink-900 hover:border-ink-900 hover:text-white transition-colors"
            aria-label="التالي"
          >
            <ChevronLeftIcon size={16} />
          </button>
        </div>
      </div>

      {/* Main Showcase Slide Content */}
      <div key={currentIndex} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-slide-in">

        {/* Photo plate for this service family */}
        <figure className="lg:col-span-5">
          <div className="relative border border-ink-900 bg-ink-950 aspect-[4/3] overflow-hidden">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={activeCard.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.15 : 0.7, ease: "easeOut" }}
              >
                <Image
                  src={activeCard.photo.src}
                  alt={activeCard.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 bg-paper px-2.5 py-1 text-[11px] font-bold text-ink-900">
              <BadgeCheckIcon size={13} className="text-brass-700" />
              {activeCard.badge}
            </div>
          </div>
          <figcaption className="flex items-baseline justify-between gap-3 border-b border-line pt-2.5 pb-2 text-[13px] text-slate-500">
            <span>{activeCard.category}</span>
            <span className="font-semibold text-slate-600">معاملة إلكترونية معتمدة</span>
          </figcaption>
        </figure>

        {/* Details & Direct CTA */}
        <div className="lg:col-span-7 space-y-5 text-right">
          <div>
            <span className="text-[13px] font-bold text-slate-400 block mb-1.5 tnum">
              الخدمة رقم {currentIndex + 1} من {cards.length}
            </span>
            <h4 className="text-xl sm:text-[1.7rem] font-extrabold text-ink-900 leading-snug">
              {activeCard.title}
            </h4>
          </div>

          <p className="text-sm text-slate-600 leading-[1.9]">
            {activeCard.description}
          </p>

          <div className="p-4 bg-brass-50 border-r-2 border-brass-600 flex items-start gap-3 text-[13px] text-slate-700">
            <span className="w-6 h-6 bg-brass-500/15 flex items-center justify-center shrink-0">
              <CheckIcon size={14} className="text-brass-700" />
            </span>
            <div className="leading-relaxed">
              <strong className="text-ink-900 font-bold">المستند المبدئي المطلوب: </strong>
              <span className="text-slate-600">{activeCard.firstStep}</span>
            </div>
          </div>

          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href={`/services/${activeCard.slug}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors text-center group"
            >
              <span>تفاصيل الخدمة والاشتراطات</span>
              <ArrowLeftIcon size={13} className="text-brass-400 transition-transform group-hover:-translate-x-1" />
            </Link>

            <a
              href={buildWhatsAppLink(`السلام عليكم مهندس أحمد، أود الاستفسار عن ${activeCard.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold bg-white text-emerald-800 border border-emerald-700/30 hover:bg-emerald-50 transition-colors text-center"
            >
              <WhatsAppIcon size={16} className="text-emerald-600" />
              <span>استفسار واتساب فوري</span>
            </a>
          </div>

        </div>

      </div>

      {/* Bottom Progress & Indicators */}
      <div className="mt-8 pt-5 border-t border-line flex items-center justify-between">
        <div className="flex items-center gap-2">
          {cards.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-[3px] transition-all duration-300 focus:outline-none ${
                idx === currentIndex ? "w-8 bg-brass-600" : "w-3 bg-line-strong hover:bg-slate-400"
              }`}
              aria-label={`الانتقال للبطاقة ${idx + 1}`}
            />
          ))}
        </div>

        <span className="text-[11px] text-slate-400 font-medium">
          تتغير تلقائياً كل 3 ثوانٍ • قف بالماوس للتثبيت
        </span>
      </div>

    </div>
  );
}
