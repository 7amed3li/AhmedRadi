import React from "react";
import Image from "next/image";
import Link from "next/link";
import { officeConfig, buildWhatsAppLink, getPhoneLink } from "@/config/officeConfig";
import EditorialServiceIndex from "@/components/EditorialServiceIndex";
import ServiceShowcase from "@/components/ServiceShowcase";
import PropertyFinder from "@/components/PropertyFinder";
import FaqAccordion from "@/components/FaqAccordion";
import InquiryForm from "@/components/InquiryForm";
import CategoryShowcase from "@/components/CategoryShowcase";
import { NajdiBand } from "@/components/Pattern";
import { Reveal, Entrance, Stagger, Item, Counter } from "@/components/anim";
import { ParallaxLayer } from "@/components/Parallax";
import { photos } from "@/data/photos";
import { getServiceBySlug } from "@/data/servicesData";
import {
  PhoneIcon,
  WhatsAppIcon,
  ArrowLeftIcon,
  CheckIcon,
} from "@/components/Icons";

const claimsRegister = [
  "رخص بناء معتمدة وفق كود البناء السعودي SBC",
  "رفع مساحي دقيق بأجهزة RTK و Total Station",
  "اعتماد وربط إلكتروني فوري عبر منصة بلدي",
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

/** Masonry wall: the rest of the graded set, varied heights. */
const masonryWall = [
  photos.villaDay,
  photos.excavatorDesert,
  photos.towersAmber,
  photos.engineersPlans,
  photos.siteRebar,
  photos.villaPool,
];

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
}: {
  number: string;
  kicker: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className={`max-w-3xl mb-12 text-right ${dark ? "on-dark" : ""}`}>
      <div className="doc-kicker">
        <span className="tnum font-display">{number}</span>
        <span>{kicker}</span>
      </div>
      <h2
        className={`text-[clamp(2.4rem,5vw,3.9rem)] font-black mt-4 leading-[1.2] ${
          dark ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`text-base leading-[1.95] mt-4 ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  const generalFaqs = [
    {
      question: "ما أول خطوة قبل بدء أي معاملة رخصة أو مساحة؟",
      answer: "الخطوة الأولى أن يكون عندك صك ملكية إلكتروني ساري. أرسل صورة الصك أو بياناته إلى المكتب، ونطابقها مع المخطط المعتمد ونظام الأمانة، ونحدد لك المسار الفني والبلدي المناسب لمعاملتك.",
    },
    {
      question: "هل يضمن المكتب قبول المعاملة في منصة بلدي أو مدة إنجاز حكومية محددة؟",
      answer: "المكتب يدقق المخططات والتقارير هندسياً ويعدها وفق الاشتراطات والأنظمة البلدية وكود البناء السعودي، حتى لا تتعثر المعاملة بملاحظات يمكن تفاديها. أما اعتماد المعاملة النهائي ورسومها فمن صلاحيات الجهة البلدية، ولا يستطيع أي مكتب أن يضمن مدة أو قراراً حكومياً.",
    },
    {
      question: "كيف يتم تحديد الأتعاب الهندسية للخدمات؟",
      answer: "تُحسب الأتعاب بوضوح تام بحسب مساحة الأرض أو المبنى ونوع المعاملة (تصميم كامل، رخصة تسوير، تقرير مساحي، شهادة إشغال) ونطاق العمل الميداني المطلوب، ويصلك عرض واضح قبل بدء التنفيذ.",
    },
    {
      question: "هل تقدمون خدمات الرفع والتقارير المساحية لجميع الأراضي في السعودية؟",
      answer: "نقدم الاستشارات الهندسية والمساحية لمدن ومناطق المملكة كافة، ويتم النزول الميداني المباشر بحسب موقع العقار ونوع الجهاز المساحي المطلوب، بالتنسيق المباشر مع المهندس أحمد راضي.",
    },
  ];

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
    <div className="bg-paper min-h-screen">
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
            sizes="100vw"
            className="object-cover kenburns"
          />
          <div className="absolute inset-0 bg-ink-950/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col min-h-[calc(100svh-4.7rem)]">
          {/* Document register line */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/20 py-3.5 text-[13px] text-slate-300">
            <span className="font-bold text-white">{officeConfig.brandName}</span>
            <span>المملكة العربية السعودية</span>
          </div>

          <div className="flex-1 flex flex-col justify-end pb-12 pt-16 max-w-4xl">
            <Entrance delay={0.05}>
              <p className="flex items-center gap-2.5 text-[13px] font-bold text-white">
                <span className="w-2 h-2 bg-emerald-500 shrink-0" />
                مكتب هندسي معتمد في جميع أنحاء المملكة العربية السعودية
              </p>
            </Entrance>

            <h1 className="text-[2.6rem] sm:text-6xl lg:text-[5.2rem] font-black text-white leading-[1.22] mt-6">
              <Entrance delay={0.15} className="block">
                <span className="block">من صك العقار إلى المخططات والرخصة،</span>
              </Entrance>
              <Entrance delay={0.3} className="block">
                <span className="block text-brass-300">بخطوات هندسية واضحة وموثوقة</span>
              </Entrance>
            </h1>

            <Entrance delay={0.45}>
              <p className="text-base sm:text-lg text-slate-200 leading-[1.95] max-w-2xl mt-6">
                بإشراف المهندس الاستشاري <strong className="font-bold text-white">{officeConfig.engineerName}</strong>. إعداد وتدقيق المخططات الإنشائية والمعمارية، رخص الإنشاء والتسوير، الرفع المساحي والتقارير المعتمدة، وتصحيح أوضاع المباني وفق كود البناء السعودي ومنصة بلدي.
              </p>
            </Entrance>

            <Entrance delay={0.58}>
              <div className="pt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#property-finder"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold bg-brass-500 text-ink-950 hover:bg-brass-400 transition-colors group"
                >
                  <span>حدّد حالة عقارك الآن</span>
                  <ArrowLeftIcon size={14} className="transition-transform group-hover:-translate-x-1" />
                </a>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold bg-white/10 text-white hover:bg-white/20 border border-white/30 backdrop-blur-sm transition-colors"
                >
                  <WhatsAppIcon size={16} className="text-emerald-400" />
                  <span>تواصل عبر واتساب</span>
                </a>

                <span className="inline-flex items-center gap-2 text-[13px] text-slate-300 sm:mr-2">
                  <PhoneIcon size={14} className="text-brass-400" />
                  <a href={getPhoneLink(0)} className="text-white hover:text-brass-300 transition-colors tnum font-bold" dir="ltr">
                    {officeConfig.phone.display}
                  </a>
                  {officeConfig.secondaryPhone && (
                    <a href={getPhoneLink(1)} className="text-white hover:text-brass-300 transition-colors tnum font-bold" dir="ltr">
                      {officeConfig.secondaryPhone.display}
                    </a>
                  )}
                </span>
              </div>
            </Entrance>
          </div>

          {/* Caption bar: the data sheet, as one ruled strip over the photo */}
          <Entrance delay={0.7}>
            <dl className="grid grid-cols-1 sm:grid-cols-3 border-t border-white/25 text-sm">
              <div className="flex items-baseline justify-between sm:justify-start gap-3 py-4 sm:pl-6 border-b sm:border-b-0 border-white/15">
                <dt className="text-slate-400 shrink-0">المهندس المشرف</dt>
                <dd className="font-bold text-white">{officeConfig.engineerName}، {officeConfig.engineerTitle}</dd>
              </div>
              <div className="flex items-baseline justify-between sm:justify-start gap-3 py-4 sm:px-6 border-b sm:border-b-0 sm:border-r border-white/15">
                <dt className="text-slate-400 shrink-0">الاعتماد الفني</dt>
                <dd className="font-bold text-white">كود البناء السعودي SBC معتمد</dd>
              </div>
              <div className="flex items-baseline justify-between sm:justify-start gap-3 py-4 sm:px-6 sm:border-r border-white/15">
                <dt className="text-slate-400 shrink-0">منصات التقديم</dt>
                <dd className="font-bold text-white">بلدي، ناجز، سلامة</dd>
              </div>
            </dl>
          </Entrance>
        </div>
      </section>

      {/* ============ 2. STAT BAND: manifesto + scale ============ */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div className="absolute inset-0">
          <Image
            src={photos.towersDark.src}
            alt={photos.towersDark.alt}
            fill
            sizes="100vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-ink-950/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <Reveal>
            <p className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.5] max-w-4xl">
              إيضاح الواقع النظامي للمعاملة البلدية دون وعود غير واقعية أو تقديرات تخمينية
            </p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 mt-12 border-t border-white/15">
            {stats.map((s, i) => (
              <div
                key={i}
                className="pt-8 px-4 sm:px-6 border-white/10 odd:border-l lg:border-l lg:last:border-l-0 text-right"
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="doc-kicker mb-8">
          <span className="tnum font-display">02</span>
          <span>سجل الخدمات</span>
        </div>
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-14" gap={0.07}>
          {claimsRegister.map((text, i) => (
            <Item key={i}>
              <div className="flex items-start gap-5 border-b border-line py-6 text-right">
                <span className="display-num text-4xl sm:text-5xl text-brass-600 shrink-0 w-16">
                  {(i + 1).toString().padStart(2, "0")}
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
      <section className="py-6 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <CategoryShowcase />
        </Reveal>
      </section>

      {/* ============ 5. PHOTO BREAK BAND + GALLERY + MASONRY WALL ============ */}
      <section className="mt-10">
        <div className="relative h-[400px] sm:h-[520px] overflow-hidden bg-ink-950">
          <ParallaxLayer amount={48}>
            <Image
              src={photos.siteFoundation.src}
              alt={photos.siteFoundation.alt}
              fill
              sizes="100vw"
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
                    <Link
                      href={`/services/${slug}`}
                      className="group block relative aspect-[3/2] overflow-hidden border border-ink-900 bg-ink-950 focus:outline-none"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-ink-950/85 text-white text-[13px] font-bold px-4 py-3 flex items-center justify-between gap-2 translate-y-1 opacity-95 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <span className="leading-snug">{svc.title}</span>
                        <ArrowLeftIcon size={14} className="text-brass-400 shrink-0 transition-transform group-hover:-translate-x-1" />
                      </span>
                    </Link>
                    <figcaption className="flex items-baseline gap-3 border-b border-line pt-3 pb-2.5 text-[13px] text-slate-500">
                      <span className="display-num text-brass-700 text-sm">
                        {(i + 1).toString().padStart(2, "0")}
                      </span>
                      <span>{photo.alt}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>

          {/* Masonry wall from the same graded set */}
          <div className="columns-2 lg:columns-3 gap-4 sm:gap-5 mt-10 [column-fill:balance]">
            {masonryWall.map((photo, i) => (
              <Reveal key={photo.src} delay={(i % 3) * 0.06} className="mb-4 sm:mb-5 break-inside-avoid">
                <figure className="group relative overflow-hidden border border-ink-900 bg-ink-950">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={i % 2 === 0 ? 1000 : 620}
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover w-full transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-ink-950/80 text-white text-[11px] sm:text-[12px] font-semibold px-3 py-2 leading-snug">
                    {photo.alt}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 6. PROPERTY FINDER ============ */}
      <section id="property-finder" className="py-14 sm:py-20 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal>
          <PropertyFinder />
        </Reveal>
      </section>

      {/* ============ 7. SERVICE INDEX ============ */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <Reveal>
          <SectionHead
            number="04"
            kicker="المخططات والمواصفات التنفيذية"
            title="نماذج المخرجات الهندسية والمساحية"
            intro="تصفح نماذج المخططات والاشتراطات الفنية المعتمدة لكل نوع من أنواع المعاملات."
          />
        </Reveal>
        <Reveal>
          <ServiceShowcase />
        </Reveal>
      </section>

      {/* ============ 9. DOCUMENT SPECIMENS: printed matter on ink ============ */}
      <section className="py-16 sm:py-24 bg-ink-950 border-t border-ink-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-12 text-right on-dark">
              <div className="doc-kicker">
                <span className="tnum font-display">05</span>
                <span>دليل الخدمات الهندسية والمساحية</span>
              </div>
              <h2 className="text-[clamp(2.4rem,5vw,3.9rem)] font-black mt-4 leading-[1.2] text-white">
                المستندات الأولية المطلوبة
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:flex md:items-start gap-8 md:gap-0">
            {documentSpecimens.map((slug, i) => {
              const svc = getServiceBySlug(slug);
              if (!svc) return null;
              return (
                <Reveal
                  key={slug}
                  delay={i * 0.08}
                  className={`md:w-1/4 ${i > 0 ? "md:-mr-5" : ""}`}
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
                      <Link
                        href={`/services/${slug}`}
                        className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold text-ink-900 hover:text-brass-700 transition-colors group"
                      >
                        <span>تفاصيل الخدمة</span>
                        <ArrowLeftIcon size={13} className="text-brass-600 transition-transform group-hover:-translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <p className="text-[13px] text-slate-300 mt-10 bg-white/[0.05] border-r-2 border-brass-500 p-4 leading-[1.9] max-w-3xl">
              <strong className="text-white">ملاحظة استرشادية: </strong>
              المستندات المذكورة مبدئية، وقد تطلب الأمانة أو الجهة المنظمة مستندات إضافية بحسب موقع العقار ونوع المعاملة.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ 10. PROCESS: photo-backed journey ============ */}
      <section id="process" className="relative overflow-hidden bg-ink-950 text-white">
        <ParallaxLayer amount={36}>
          <Image
            src={photos.engineersPlans.src}
            alt={photos.engineersPlans.alt}
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-ink-950/55" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <SectionHead
              dark
              number="06"
              kicker="آلية تنفيذ المعاملات"
              title="مسار إنجاز المعاملة من الصك إلى الاعتماد"
              intro="أربعة مراحل واضحة المعالم ومنظمة تفصّل دور العميل والمكتب الهندسي والجهة الرسمية."
            />
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 text-right" gap={0.14}>
            {phases.map((phase) => (
              <Item key={phase.n}>
                <div className="border-t-2 border-brass-500 pt-5">
                  <span className="display-num text-6xl sm:text-7xl text-brass-400 block">{phase.n}</span>
                  <h3 className="text-lg font-bold text-white mt-4">{phase.t}</h3>
                  <p className="text-sm text-slate-300 leading-[1.95] mt-2">{phase.d}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============ 11. PROFESSIONAL STANDARDS: full-bleed ink ============ */}
      <section id="trust" className="bg-ink-950 text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <SectionHead
              dark
              number="07"
              kicker="المعايير المهنية"
              title="النزاهة الفنية والشفافية مع العميل"
            />
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12 text-right" gap={0.12}>
            {standards.map((item) => (
              <Item key={item.n}>
                <div className="border-t border-white/15 pt-6">
                  <span className="display-num text-6xl text-brass-500/85 block">{item.n}</span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-5 leading-snug">{item.t}</h3>
                  <p className="text-sm text-slate-400 leading-[1.95] mt-3">{item.d}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============ 12. FAQ ============ */}
      <section id="faq" className="py-14 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
      <section className="py-14 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <Reveal>
          <InquiryForm />
        </Reveal>
      </section>

    </div>
  );
}
