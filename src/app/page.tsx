import React from "react";
import Image from "next/image";
import Link from "next/link";
import { officeConfig, buildWhatsAppLink } from "@/config/officeConfig";
import EditorialServiceIndex from "@/components/EditorialServiceIndex";
import FaqAccordion from "@/components/FaqAccordion";
import { NajdiBand } from "@/components/Pattern";
import LazySection from "@/components/LazySection";
import { Reveal, Entrance, Stagger, Item, Counter, WordReveal } from "@/components/anim";
import { arNum } from "@/lib/utils";
import { ParallaxLayer, ParallaxImg } from "@/components/Parallax";
import HeroCurtain from "@/components/HeroCurtain";
import HeroVideo from "@/components/HeroVideo";
import OfficeSeal from "@/components/OfficeSeal";
import AvailabilityStatus from "@/components/AvailabilityStatus";
import DropCapText from "@/components/DropCap";
import {
  WhiteLandNotice,
  CadastralRegistrationHomeNotice,
} from "@/components/DeadlineNotices";
import { PullQuote } from "@/components/MarginNote";
import { serviceCategories } from "@/data/servicesData";
import { photos } from "@/data/photos";
import { getAllServices, getServiceBySlug } from "@/data/servicesData";
import { generalFaqs } from "@/data/siteContent";
import {
  WhatsAppIcon,
  ArrowLeftIcon,
  CheckIcon,
} from "@/components/Icons";

const claimsRegister = [
  "رخص بناء معتمدة وفق كود البناء السعودي SBC",
  "رفع مساحي دقيق بأجهزة RTK و Total Station",
  "تقديم ومتابعة إلكترونية عبر منصة بلدي",
  "إصدار رخص تسوير الأراضي الفضاء تجنباً للغرامات",
  "شهادات إتمام البناء والإشغال وإطلاق التيار الكهربائي",
  "تحديث الصكوك الورقية عبر البورصة العقارية وبوابة ناجز",
  "تصحيح أوضاع المباني وفحص السلامة الإنشائية",
  "استشارات هندسية متخصصة ومراجعة الصكوك",
];

const stats = [
  { value: "12", label: "خدمة هندسية ومساحية في الدليل" },
  { value: "06", label: "فئات رئيسية للمعاملات البلدية والمساحية" },
  { value: "04", label: "مراحل من الصك إلى الاعتماد" },
  { value: "24–48", label: "ساعة للنزول الميداني لإصدار التقرير المساحي" },
];

/** Two large gallery photographs under the break band (item: fewer, bigger). */
const galleryLarge = [
  { slug: "building-license", photo: photos.drafting },
  { slug: "cadastral-report", photo: photos.compoundAerial },
];

/** Masonry wall (mobile) and horizontal gallery (desktop): the rest of
 *  the graded set. Labels are the categories the photos belong to,
 *  never descriptions of what is inside a picture. */
const masonryWall = [
  { photo: photos.villaDay, category: "building_licenses" },
  { photo: photos.excavatorDesert, category: "surveying" },
  { photo: photos.towersAmber, category: "modifications" },
  { photo: photos.engineersPlans, category: "civil_defense" },
  { photo: photos.siteRebar, category: "building_licenses" },
  { photo: photos.villaPool, category: "occupancy" },
];

const categoryTitle = (id: string) =>
  serviceCategories.find((c) => c.id === id)?.title ?? "";

const documentSpecimens = [
  "building-license",
  "cadastral-report",
  "occupancy-certificate",
  "land-fencing-license",
];

const phases = [
  {
    n: "01",
    t: "دراسة الصك والموقع",
    d: "مراجعة الصك الإلكتروني، مطابقة بيانات الأمانة، وتحديد نوع المعاملة والمسار الفني السليم.",
  },
  {
    n: "02",
    t: "المعاينة الميدانية والرفع",
    d: "النزول الميداني بأجهزة الرصد والمساحة لرفع المناسيب والحدود، أو فحص المبنى القائم ومطابقته.",
  },
  {
    n: "03",
    t: "المخططات والتقارير",
    d: "إعداد المخططات المعمارية والإنشائية أو التقرير المساحي الإلكتروني وفق كود البناء السعودي.",
  },
  {
    n: "04",
    t: "الرفع والاعتماد البلدي",
    d: "تقديم المعاملة عبر منصة بلدي ومتابعة ملاحظات التدقيق الهندسي حتى صدور الرخصة وفاتورة السداد.",
  },
];

const standards = [
  {
    n: "01",
    t: "التوافق مع كود البناء السعودي SBC",
    d: "إعداد وتدقيق المخططات الإنشائية والمعمارية وفق اشتراطات الكود المعتمد لتفادي الملاحظات البلدية أثناء المراجعة.",
  },
  {
    n: "02",
    t: "شفافية الأتعاب والرسوم",
    d: "تحديد الأتعاب الهندسية بوضوح مسبق، مع الفصل بين أتعاب المكتب والرسوم البلدية الحكومية التي يسددها المالك عبر سداد.",
  },
  {
    n: "03",
    t: "التقدير الواقعي للمدد",
    d: "لا نطلق وعوداً غير مسؤولة بالقبول الفوري أو بمدد إنجاز حكومية ثابتة خارج نطاق صلاحيات المكتب الهندسي؛ نلتزم بالدقة والمتابعة المهنية.",
  },
];

function SectionHead({
  number,
  kicker,
  title,
  intro,
  dark = false,
  dropCap = false,
}: {
  number: string;
  kicker: string;
  title: string;
  intro?: string;
  dark?: boolean;
  dropCap?: boolean;
}) {
  return (
    <div className={`max-w-3xl mb-9 sm:mb-11 text-right ${dark ? "on-dark" : ""}`}>
      <div className="doc-kicker">
        <span className="tnum font-display">{arNum(number)}</span>
        <span>{kicker}</span>
      </div>
      <h2
        className={`text-[clamp(2.4rem,5vw,3.9rem)] font-black mt-4 leading-[1.32] ${
          dark ? "text-white" : "text-ink-900"
        }`}
      >
        <WordReveal text={title} />
      </h2>
      {intro &&
        (dropCap ? (
          <DropCapText
            text={intro}
            className={`text-lg leading-[1.95] mt-4 ${dark ? "text-slate-300" : "text-slate-600"}`}
          />
        ) : (
          <p className={`text-lg leading-[1.95] mt-4 ${dark ? "text-slate-300" : "text-slate-600"}`}>
            {intro}
          </p>
        ))}
    </div>
  );
}

export default function HomePage() {
  const homeFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": generalFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="bg-paper paper-grain min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />

      {/* ============ 1. HERO: full-viewport photo, caption bar ============ */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div className="absolute inset-0">
          <Image
            src={photos.heroRiyadh.src}
            alt={photos.heroRiyadh.alt}
            fill
            priority
            fetchPriority="high"
            quality={60}
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover kenburns"
          />
        </div>
        {/* The hero film (desktop only, graded like the photographs);
            the Riyadh photograph above stays as poster and fallback. */}
        <HeroVideo />
        <div className="absolute inset-0 bg-ink-950/70" />
        <HeroCurtain />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:min-h-[calc(100svh-4.7rem)]">
          {/* Document register line: the office name and its certified
              standing in one row, stated once. */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/20 py-3 text-[13px] text-slate-300">
            <span className="font-bold text-white">{officeConfig.brandName}</span>
            <span>مكتب هندسي معتمد في جميع أنحاء المملكة العربية السعودية</span>
          </div>

          <div className="flex-1 flex flex-col justify-end pb-8 pt-10 sm:pb-12 sm:pt-14 max-w-4xl">
            <h1 className="text-[2.75rem] sm:text-6xl lg:text-[5.4rem] font-black text-white leading-[1.3]">
              <Entrance delay={0.15} className="block">
                <span className="block">من صك العقار إلى المخططات والرخصة، </span>
              </Entrance>
              <Entrance delay={0.25} className="block">
                <span className="block">بخطوات هندسية واضحة وموثوقة</span>
              </Entrance>
            </h1>

            <Entrance delay={0.35}>
              <p className="text-lg text-slate-200 leading-[1.95] max-w-2xl mt-6">
                بإشراف المهندس الاستشاري <strong className="font-bold">{officeConfig.engineerName}</strong>. إعداد وتدقيق المخططات الإنشائية والمعمارية، رخص الإنشاء والتسوير، الرفع المساحي والتقارير المعتمدة، وتصحيح أوضاع المباني وفق كود البناء السعودي ومنصة بلدي.
              </p>
            </Entrance>

            <Entrance delay={0.45}>
              <div className="pt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#property-finder"
                  className="font-data inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold bg-brass-500 text-ink-950 hover:bg-brass-400 transition-colors group"
                >
                  <span>حدّد حالة عقارك الآن</span>
                  <ArrowLeftIcon size={14} className="transition-transform group-hover:-translate-x-1" />
                </a>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-data inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold bg-white/10 text-white hover:bg-white/20 border border-white/30 backdrop-blur-sm transition-colors"
                >
                  <WhatsAppIcon size={16} />
                  <span>تواصل عبر واتساب</span>
                </a>

                <a
                  href={`tel:${officeConfig.phone.international}`}
                  dir="ltr"
                  className="font-data inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold bg-white/10 text-white hover:bg-white/20 border border-white/30 backdrop-blur-sm transition-colors"
                >
                  <span>{officeConfig.phone.display}</span>
                </a>

              </div>
              <div className="pt-5">
                <AvailabilityStatus dark />
              </div>
            </Entrance>
          </div>

          {/* Caption bar: the data sheet, as one ruled strip over the photo */}
          <Entrance delay={0.55}>
            <dl className="font-data grid grid-cols-1 sm:grid-cols-3 border-t border-white/25 text-sm">
              <div className="flex items-baseline justify-between sm:justify-start gap-3 py-3 sm:py-4 sm:pl-6 border-b sm:border-b-0 border-white/15">
                <dt className="font-semibold text-slate-400 shrink-0">المهندس المشرف</dt>
                <dd className="font-bold text-white">{officeConfig.engineerName}، {officeConfig.engineerTitle}</dd>
              </div>
              <div className="flex items-baseline justify-between sm:justify-start gap-3 py-3 sm:py-4 sm:px-6 border-b sm:border-b-0 sm:border-r border-white/15">
                <dt className="font-semibold text-slate-400 shrink-0">الاعتماد الفني</dt>
                <dd className="font-bold text-white">كود البناء السعودي SBC معتمد</dd>
              </div>
              <div className="flex items-baseline justify-between sm:justify-start gap-3 py-3 sm:py-4 sm:px-6 sm:border-r border-white/15">
                <dt className="font-semibold text-slate-400 shrink-0">منصات التقديم</dt>
                <dd className="font-bold text-white">بلدي، ناجز، سلامة</dd>
              </div>
            </dl>
          </Entrance>
        </div>
      </section>

      {/* Dated deadline notices, directly under the hero.
          White-land notice: remove or update after 31 Dec 2026. */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-4">
        <WhiteLandNotice />
        <CadastralRegistrationHomeNotice />
      </section>

      {/* ============ 2. STAT BAND: manifesto + scale ============ */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <ParallaxImg
          src={photos.towersDark.src}
          alt={photos.towersDark.alt}
          sizes="(max-width: 768px) 100vw, 1200px"
          className="absolute inset-0"
          imgClassName="opacity-25"
        />
        <div className="absolute inset-0 bg-ink-950/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Reveal>
            <p className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.55] max-w-4xl">
              إيضاح الواقع النظامي للمعاملة البلدية دون وعود غير واقعية أو تقديرات تخمينية
            </p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 mt-9 border-t border-white/15">
            {stats.map((s, i) => (
              <div
                key={i}
                className="pt-6 px-4 sm:px-6 border-white/10 odd:border-l lg:border-l lg:last:border-l-0 text-right"
              >
                <Counter
                  value={s.value}
                  className="display-num block whitespace-nowrap text-[clamp(3.1rem,6vw,5.1rem)] text-brass-400"
                />
                <span className="block text-[13px] text-slate-300 mt-3 leading-relaxed">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3. CLAIMS LEDGER ============ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="doc-kicker mb-6">
          <span className="tnum font-display">٠٢</span>
          <span>سجل الخدمات</span>
        </div>
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-14" gap={0.07}>
          {claimsRegister.map((text, i) => (
            <Item key={i}>
              <div className="flex items-start gap-5 border-b border-line py-5 text-right">
                <span className="display-num text-4xl sm:text-5xl text-brass-600 shrink-0 w-16">
                  {arNum((i + 1).toString().padStart(2, "0"))}
                </span>
                <span className="text-xl sm:text-2xl font-bold text-ink-900 leading-[1.55] pt-1.5">
                  {text}
                </span>
              </div>
            </Item>
          ))}
        </Stagger>
      </section>

      {/* ============ 4. EXPANDING PANELS SHOWCASE ============ */}
      <section className="py-4 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <LazySection name="category" heading="أبرز الخدمات الهندسية والمساحية في منصة بلدي" />
        </Reveal>
      </section>

      {/* ============ 5. PHOTO BREAK BAND + GALLERY + MASONRY WALL ============ */}
      <section className="mt-6">
        <div className="relative h-[400px] sm:h-[520px] overflow-hidden bg-ink-950">
          <ParallaxLayer amount={48}>
            <Image
              src={photos.siteFoundation.src}
              alt={photos.siteFoundation.alt}
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />
          </ParallaxLayer>
          <div className="absolute inset-0 bg-ink-950/45" />
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-end pb-12 on-dark">
            <Reveal>
              <span className="doc-kicker mb-3">
                <span>سجل الخدمات</span>
              </span>
              <p className="font-display text-3xl sm:text-5xl font-black text-white leading-[1.35] max-w-3xl">
                رفع مساحي دقيق بأجهزة RTK و Total Station
              </p>
            </Reveal>
          </div>
        </div>

        {/* Two large photographs, properly captioned */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {galleryLarge.map(({ slug, photo }, i) => {
              const svc = getServiceBySlug(slug);
              if (!svc) return null;
              return (
                <Reveal key={slug} delay={i * 0.08}>
                  <figure>
                    <Link prefetch={false}
                      href={`/services/${slug}`}
                      className="group block relative aspect-[3/2] overflow-hidden border border-ink-900 bg-ink-950 focus:outline-none"
                    >
                      <ParallaxImg
                        src={photo.src}
                        alt={photo.alt}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="absolute inset-0"
                        imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-ink-950/85 text-white text-[13px] font-bold px-4 py-3 flex items-center justify-between gap-2 translate-y-1 opacity-95 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <span className="leading-snug">{svc.title}</span>
                        <ArrowLeftIcon size={14} className="shrink-0 transition-transform group-hover:-translate-x-1" />
                      </span>
                    </Link>
                  </figure>
                </Reveal>
              );
            })}
          </div>

          {/* Masonry wall (below lg): the same graded set, uncaptioned.
              Photographs are never narrated; the alt text stays in the
              markup only, for accessibility and search. */}
          <div className="columns-2 gap-4 mt-6 [column-fill:balance] lg:hidden">
            {masonryWall.map(({ photo }, i) => (
              <Reveal key={photo.src} delay={(i % 2) * 0.06} className="mb-4 break-inside-avoid">
                <figure className="relative overflow-hidden border border-ink-900 bg-ink-950">
                  <ParallaxImg
                    src={photo.src}
                    alt={photo.alt}
                    sizes="50vw"
                    className={`relative w-full ${i % 2 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Horizontal gallery (lg and up): vertical scroll drives the
            track sideways. Labels are category names only. */}
        <LazySection name="gallery" items={masonryWall.map(({ photo, category }, i) => ({
            photo,
            label: categoryTitle(category),
            tall: i % 2 === 1,
          }))} />
      </section>

      {/* ============ 6. PROPERTY FINDER ============ */}
      <section id="property-finder" className="py-12 sm:py-16 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal>
          <LazySection
            name="finder"
            heading="حدد حالة عقارك لمعرفة المسار الفني الصحيح"
            services={getAllServices().map((svc) => ({
              slug: svc.slug,
              whatsappMessage: svc.whatsappMessage,
              preliminaryDocs: svc.preliminaryDocs,
              firstStepTitle: svc.processSteps[0]?.title ?? "",
              firstStepDescription: svc.processSteps[0]?.description ?? "",
            }))}
          />
        </Reveal>
      </section>

      {/* ============ 6b. DOCUMENT CHECKLIST TOOL ============ */}
      <section id="checklist" className="pb-12 sm:pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <Reveal>
          <LazySection
            name="checklist"
            heading="قائمة تجهيز مستندات المعاملة"
            services={getAllServices().map((svc) => ({
              slug: svc.slug,
              title: svc.title,
              whatsappMessage: svc.whatsappMessage,
              preliminaryDocs: svc.preliminaryDocs,
            }))}
          />
        </Reveal>
      </section>

      {/* ============ 7. SERVICE INDEX ============ */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            number="03"
            kicker="دليل الخدمات الهندسية والمساحية"
            title="المعاملات البلدية والمساحية المعتمدة"
            intro="اضغط على أي خدمة لاستعراض نطاق العمل الفني، المستندات المبدئية، ومسار التقديم عبر المنصات الحكومية."
          />
        </Reveal>
        <EditorialServiceIndex />
      </section>

      {/* ============ 8. OUTPUT SPECIMENS ============ */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <Reveal>
          <SectionHead
            number="04"
            kicker="المخططات والمواصفات التنفيذية"
            title="نماذج المخرجات الهندسية والمساحية"
            intro="تصفح نماذج المخططات والاشتراطات الفنية المعتمدة لكل نوع من أنواع المعاملات."
          />
        </Reveal>
        <Reveal>
          <LazySection name="showcase" heading="نماذج المخرجات الهندسية والمساحية" />
        </Reveal>
      </section>

      {/* ============ 9. DOCUMENT SPECIMENS: printed matter on ink ============ */}
      <section className="relative py-12 sm:py-20 bg-ink-950 border-t border-ink-900 overflow-visible md:overflow-hidden">
        {/* The office seal, stamped on the section like on a file cover */}
        <OfficeSeal className="absolute top-8 left-5 sm:left-10 w-24 h-24 sm:w-32 sm:h-32 text-brass-500/45 -rotate-[10deg] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-9 sm:mb-11 text-right on-dark">
              <div className="doc-kicker">
                <span className="tnum font-display">٠٥</span>
                <span>دليل الخدمات الهندسية والمساحية</span>
              </div>
              <h2 className="text-[clamp(2.4rem,5vw,3.9rem)] font-black mt-4 leading-[1.32] text-white">
                <WordReveal text="المستندات الأولية المطلوبة" />
              </h2>
            </div>
          </Reveal>

          <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-0">
            {documentSpecimens.map((slug, i) => {
              const svc = getServiceBySlug(slug);
              if (!svc) return null;
              return (
                <Reveal
                  key={slug}
                  delay={i * 0.08}
                  className={`md:w-1/4 sticky md:static ${i > 0 ? "md:-mr-5" : ""}`}
                  style={{ top: `calc(5.2rem + ${i * 16}px)` }}
                >
                  <article
                    className={`bg-paper text-slate-800 aspect-[1/1.414] flex flex-col shadow-[0_35px_60px_-20px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:-translate-y-2.5 hover:rotate-0 ${
                      i % 2 === 0 ? "md:rotate-[1.1deg]" : "md:-rotate-[1.1deg]"
                    }`}
                  >
                    <NajdiBand tone="rgba(154,122,51,0.6)" className="opacity-80 shrink-0" />
                    <div className="p-5 sm:p-6 flex flex-col flex-1 min-h-0">
                      <span className="text-[11px] font-semibold text-brass-700 border border-line px-2 py-0.5 self-start">
                        {svc.categoryName}
                      </span>
                      <h3 className="font-display text-xl font-black text-ink-900 mt-3 leading-snug">
                        {svc.title}
                      </h3>
                      <div className="border-t border-line mt-4 pt-1.5 flex-1 overflow-hidden">
                        {svc.preliminaryDocs.slice(0, 4).map((doc, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 py-2 border-b border-line text-[12.5px] text-slate-700">
                            <span className="w-5 h-5 border border-line-strong bg-white flex items-center justify-center shrink-0 mt-0.5">
                              <CheckIcon size={11} className="text-brass-700" />
                            </span>
                            <span className="leading-[1.8]">{doc}</span>
                          </div>
                        ))}
                      </div>
                      <Link prefetch={false}
                        href={`/services/${slug}`}
                        className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold text-ink-900 hover:text-brass-700 transition-colors group"
                      >
                        <span>تفاصيل الخدمة</span>
                        <ArrowLeftIcon size={13} className="transition-transform group-hover:-translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <p className="text-[13px] text-slate-300 mt-8 bg-white/[0.05] border-r-2 border-brass-500 p-4 leading-[1.9] max-w-3xl">
              <strong>ملاحظة استرشادية: </strong>
              المستندات المذكورة مبدئية، وقد تطلب الأمانة أو الجهة المنظمة مستندات إضافية بحسب موقع العقار ونوع المعاملة.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ 10. PROCESS: photo-backed journey, stacking cards ============ */}
      <section id="process" className="relative bg-ink-950 text-white">
        <ParallaxLayer amount={36}>
          <Image
            src={photos.engineersPlans.src}
            alt={photos.engineersPlans.alt}
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover opacity-30"
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-ink-950/55" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <Reveal>
            <SectionHead
              dark
              dropCap
              number="06"
              kicker="آلية تنفيذ المعاملات"
              title="مسار إنجاز المعاملة من الصك إلى الاعتماد"
              intro="أربعة مراحل واضحة المعالم ومنظمة تفصّل دور العميل والمكتب الهندسي والجهة الرسمية."
            />
          </Reveal>

          {/* On desktop each phase card sticks and the next slides over
              it; on mobile they simply stack in order. */}
          <div className="max-w-4xl">
            {phases.map((phase, i) => (
              <div
                key={phase.n}
                className="lg:sticky mb-4 last:mb-0"
                style={{ top: `calc(6.2rem + ${i * 1.35}rem)` }}
              >
                <Reveal y={24}>
                  <div className="bg-ink-900 border-t-2 border-brass-500 shadow-[0_30px_50px_-25px_rgba(0,0,0,0.8)] p-6 sm:p-8 flex flex-col sm:flex-row gap-4 sm:gap-8 items-start text-right">
                    <span className="display-num text-6xl sm:text-7xl text-brass-400 shrink-0">{arNum(phase.n)}</span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{phase.t}</h3>
                      <p className="text-sm text-slate-300 leading-[1.95] mt-2">{phase.d}</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 11. PROFESSIONAL STANDARDS: full-bleed ink ============ */}
      <section id="trust" className="bg-ink-950 text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <Reveal>
            <SectionHead
              dark
              number="07"
              kicker="المعايير المهنية"
              title="النزاهة الفنية والشفافية مع العميل"
            />
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-9 text-right" gap={0.12}>
            {standards.map((item, i) => (
              <Item key={item.n}>
                <div className="border-t border-white/15 pt-6">
                  <div className="flex items-baseline gap-4">
                    <span className="display-num text-4xl text-brass-600 shrink-0">{arNum(item.n)}</span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">{item.t}</h3>
                  </div>
                  {i === 0 ? (
                    <DropCapText
                      text={item.d}
                      className="text-sm text-slate-400 leading-[1.95] mt-3"
                    />
                  ) : (
                    <p className="text-sm text-slate-400 leading-[1.95] mt-3">{item.d}</p>
                  )}
                </div>
              </Item>
            ))}
          </Stagger>

          {/* One sentence from the office's own FAQ, set as it deserves:
              the honesty the whole section stands on. */}
          <Reveal className="mt-12 max-w-4xl">
            <PullQuote
              dark
              text="أما اعتماد المعاملة النهائي ورسومها فمن صلاحيات الجهة البلدية، ولا يستطيع أي مكتب أن يضمن مدة أو قراراً حكومياً."
            />
          </Reveal>
        </div>
      </section>

      {/* ============ 11b. SERVICE AREA: the declared coverage, as a band ============ */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <ParallaxImg
          src={photos.compoundAerial.src}
          alt={photos.compoundAerial.alt}
          sizes="(max-width: 768px) 100vw, 1200px"
          className="absolute inset-0"
          imgClassName="opacity-40"
        />
        <div className="absolute inset-0 bg-ink-950/45" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Reveal>
            <span className="text-[13px] font-bold text-brass-300 block mb-3">نطاق الخدمة</span>
            <p className="font-display text-3xl sm:text-5xl font-black leading-[1.35] max-w-3xl">
              {officeConfig.location.city}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-7">
              {officeConfig.location.serviceRegions.map((region) => (
                <span
                  key={region}
                  className="text-[13px] font-bold text-white border border-white/35 bg-ink-950/50 px-3.5 py-1.5"
                >
                  {region}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 12. FAQ ============ */}
      <section id="faq" className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            number="08"
            kicker="إجابات واضحة ومسؤولة"
            title="الأسئلة الشائعة حول المعاملات الهندسية"
          />
        </Reveal>
        <FaqAccordion items={generalFaqs} />
      </section>

      {/* ============ 13. INQUIRY FORM ============ */}
      <section id="contact-form" className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line scroll-mt-28">
        <Reveal>
          <LazySection
            name="inquiry"
            heading="طلب مراجعة معاملة هندسية"
            services={getAllServices().map((svc) => ({
              slug: svc.slug,
              title: svc.title,
            }))}
          />
          <p className="text-sm text-slate-600 mt-4 text-right">
            لو لم يظهر النموذج، تواصل مباشرة عبر{" "}
            <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="font-bold underline">واتساب</a>
            {" "}أو الاتصال على{" "}
            <a href="tel:+966546525091" className="font-bold underline">+966 54 652 5091</a>
            {" "}السبت إلى الخميس ٩ صباحاً إلى ٩ مساءً بتوقيت السعودية، والجمعة إجازة.
          </p>
        </Reveal>
      </section>

    </div>
  );
}
