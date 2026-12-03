"use client";

import React, { useEffect, useRef, useState } from "react";
import { arNum } from "@/lib/utils";
import Link from "next/link";
import { ParallaxImg } from "@/components/Parallax";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { photos, type SitePhoto } from "@/data/photos";
import { EASE } from "@/components/anim";
import {
  ArrowLeftIcon,
  WhatsAppIcon,
  CheckIcon,
  BadgeCheckIcon,
} from "@/components/Icons";

interface ShowcaseCard {
  id: string;
  category: string;
  title: string;
  description: string;
  firstStep: string;
  slug: string;
  badge: string;
  photo: SitePhoto;
}

/** The same six featured services the old autoplay carousel rotated,
 *  unchanged: same names, same descriptions, same photos. */
const cards: ShowcaseCard[] = [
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
    badge: "دقة RTK ±٢ مم",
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

function CardBody({ card, dark }: { card: ShowcaseCard; dark?: boolean }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 bg-paper px-2.5 py-1 text-[11px] font-bold text-ink-900">
          <BadgeCheckIcon size={13} />
          {card.badge}
        </span>
        <span className={`text-[12px] font-semibold ${dark ? "text-brass-300" : "text-brass-700"}`}>
          {card.category}
        </span>
      </div>

      <h4 className={`font-extrabold leading-snug mt-3 ${dark ? "text-white text-xl xl:text-2xl" : "text-ink-900 text-lg"}`}>
        {card.title}
      </h4>

      <p className={`text-sm leading-[1.9] mt-2 ${dark ? "text-slate-200" : "text-slate-600"}`}>
        {card.description}
      </p>

      <div className={`mt-4 flex items-start gap-2.5 text-[13px] leading-relaxed p-3.5 ${
        dark
          ? "bg-white/[0.07] border-r-2 border-brass-500 text-slate-200"
          : "bg-brass-50 border-r-2 border-brass-600 text-slate-700"
      }`}>
        <span className={`w-6 h-6 flex items-center justify-center shrink-0 ${dark ? "bg-brass-500/20" : "bg-brass-500/15"}`}>
          <CheckIcon size={13} className={dark ? "text-brass-300" : "text-brass-700"} />
        </span>
        <div>
          <strong className="font-bold">المستند المبدئي المطلوب: </strong>
          <span>{card.firstStep}</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <Link
          href={`/services/${card.slug}`}
          className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-bold transition-colors group ${
            dark
              ? "bg-brass-500 text-ink-950 hover:bg-brass-400"
              : "bg-ink-900 text-white hover:bg-ink-800"
          }`}
        >
          <span>تفاصيل الخدمة والاشتراطات</span>
          <ArrowLeftIcon size={13} className="transition-transform group-hover:-translate-x-1" />
        </Link>
        <a
          href={buildWhatsAppLink(`السلام عليكم مهندس أحمد، أود الاستفسار عن ${card.title}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-bold transition-colors ${
            dark
              ? "bg-white/10 text-white border border-white/30 hover:bg-white/20"
              : "bg-white text-emerald-800 border border-emerald-700/30 hover:bg-emerald-50"
          }`}
        >
          <WhatsAppIcon size={15} />
          <span>استفسار واتساب فوري</span>
        </a>
      </div>
    </>
  );
}

export default function CategoryShowcase() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  // The first plate is part of the server-rendered page and must ship
  // visible; its entrance animation only applies to plates mounted
  // after hydration (card switches).
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const railRef = useRef<HTMLDivElement>(null);

  const onRailScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(1, Math.abs(el.scrollLeft) / max) : 0);
  };

  return (
    <div>
      {/* Header */}
      <div className="border-b-2 border-ink-900 pb-5 mb-7 text-right">
        <span className="text-[13px] font-bold text-brass-700 block">
          استعراض الخدمات التفاعلي
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-ink-900 mt-1.5">
          أبرز الخدمات الهندسية والمساحية في منصة بلدي
        </h3>
      </div>

      {/* Desktop: expanding photo panels */}
      <div className="hidden lg:flex gap-2 h-[560px] xl:h-[600px]" role="list">
        {cards.map((card, i) => {
          const isActive = active === i;
          return (
            <motion.article
              key={card.id}
              role="listitem"
              className="relative overflow-hidden bg-ink-950 min-w-0 border border-ink-900"
              style={{ flexBasis: 0 }}
              animate={{ flexGrow: isActive ? 3.6 : 1 }}
              transition={{ duration: reduce ? 0.15 : 0.8, ease: EASE }}
              onMouseEnter={() => setActive(i)}
            >
              <ParallaxImg
                src={card.photo.src}
                alt={card.photo.alt}
                sizes={isActive ? "45vw" : "12vw"}
                className="absolute inset-0"
                imgClassName={`transition-all duration-[1400ms] ease-out ${isActive ? "scale-100" : "scale-110 opacity-80"}`}
              />
              <div className={`absolute inset-0 transition-colors duration-700 ${isActive ? "bg-ink-950/10" : "bg-ink-950/45"}`} />

              {/* Collapsed label: numeral above, category written vertically */}
              {!isActive && (
                <>
                  <span className="display-num absolute top-5 inset-x-0 text-center text-2xl text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
                    {arNum((i + 1).toString().padStart(2, "0"))}
                  </span>
                  <span className="absolute bottom-6 inset-x-0 flex justify-center">
                    <span className="[writing-mode:vertical-rl] text-[15px] font-bold text-white tracking-wide drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
                      {card.category}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-expanded={false}
                    aria-label={`عرض ${card.title}`}
                    className="absolute inset-0 z-10 w-full h-full cursor-pointer focus:outline-none"
                  />
                </>
              )}

              {/* Expanded content plate */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    key="plate"
                    initial={
                      hydrated ? { opacity: 0, y: reduce ? 0 : 26 } : false
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0.12 : 0.55, delay: reduce ? 0 : 0.22, ease: EASE }}
                    className="absolute inset-x-0 bottom-0 z-10 bg-ink-950/[0.88] backdrop-blur-[3px] p-6 xl:p-7 text-right"
                  >
                    <CardBody card={card} dark />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>

      {/* Mobile / tablet: swipeable scroll-snap rail */}
      <div className="lg:hidden">
        <div
          ref={railRef}
          onScroll={onRailScroll}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-1 -mx-4 px-4"
        >
          {cards.map((card) => (
            <article
              key={card.id}
              className="snap-center shrink-0 w-[86%] sm:w-[62%] bg-white border border-line-strong flex flex-col"
            >
              <div className="relative h-52 shrink-0 overflow-hidden bg-ink-950">
                <ParallaxImg
                  src={card.photo.src}
                  alt={card.photo.alt}
                  sizes="86vw"
                  className="absolute inset-0"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-paper px-2.5 py-1 text-[11px] font-bold text-ink-900">
                  <BadgeCheckIcon size={13} />
                  {card.badge}
                </span>
              </div>
              <div className="p-5 text-right flex flex-col flex-1">
                <CardBody card={card} />
              </div>
            </article>
          ))}
        </div>

        {/* Scroll progress, no controls */}
        <div className="relative h-[3px] bg-line mt-4" aria-hidden="true">
          <div
            className="absolute top-0 right-0 h-full bg-brass-600 transition-[width] duration-150"
            style={{ width: `${14 + progress * 86}%` }}
          />
        </div>
      </div>
    </div>
  );
}
