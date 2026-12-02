import React from "react";
import Image from "next/image";
import Link from "next/link";
import { officeConfig, buildWhatsAppLink, getPhoneLink } from "@/config/officeConfig";
import EditorialServiceIndex from "@/components/EditorialServiceIndex";
import ServiceShowcase from "@/components/ServiceShowcase";
import PropertyFinder from "@/components/PropertyFinder";
import FaqAccordion from "@/components/FaqAccordion";
import InquiryForm from "@/components/InquiryForm";
import AutoServiceCarousel from "@/components/AutoServiceCarousel";
import { NajdiBand, StarLattice } from "@/components/Pattern";
import { Reveal, Entrance, Stagger, Item, Counter } from "@/components/anim";
import { photos } from "@/data/photos";
import { getServiceBySlug } from "@/data/servicesData";
import {
  PhoneIcon,
  WhatsAppIcon,
  ArrowLeftIcon,
  LandmarkIcon,
  RulerIcon,
  ZapIcon,
  BrickWallIcon,
  LightbulbIcon,
  ScrollTextIcon,
  BuildingIcon,
  HandshakeIcon,
  CheckIcon,
} from "@/components/Icons";

const claimsRegister = [
  { text: "رخص بناء معتمدة وفق كود البناء السعودي SBC", icon: LandmarkIcon },
  { text: "رفع مساحي دقيق بأجهزة RTK و Total Station", icon: RulerIcon },
  { text: "اعتماد وربط إلكتروني فوري عبر منصة بلدي", icon: ZapIcon },
  { text: "إصدار رخص تسوير الأراضي الفضاء تجنباً للغرامات", icon: BrickWallIcon },
  { text: "شهادات إتمام البناء والإشغال وإطلاق التيار الكهربائي", icon: LightbulbIcon },
  { text: "تحديث الصكوك الورقية عبر البورصة العقارية وبوابة ناجز", icon: ScrollTextIcon },
  { text: "تصحيح أوضاع المباني وفحص السلامة الإنشائية", icon: BuildingIcon },
  { text: "استشارات هندسية متخصصة ومراجعة الصكوك", icon: HandshakeIcon },
];

const stats = [
  { value: "12", label: "خدمة هندسية ومساحية في الدليل" },
  { value: "06", label: "فئات رئيسية للمعاملات البلدية والمساحية" },
  { value: "04", label: "مراحل من الصك إلى الاعتماد" },
  { value: "24–48", label: "ساعة للنزول الميداني لإصدار التقرير المساحي" },
];

const galleryItems = [
  { slug: "occupancy-certificate", photo: photos.villaDusk },
  { slug: "building-license", photo: photos.drafting },
  { slug: "cadastral-report", photo: photos.compoundAerial },
  { slug: "residential-to-commercial", photo: photos.facadeGlass },
];

const documentSpecimens = ["building-license", "cadastral-report", "occupancy-certificate"];

function SectionHead({
  number,
  kicker,
  title,
  intro,
}: {
  number: string;
  kicker: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-3xl mb-10 text-right">
      <div className="doc-kicker">
        <span className="tnum font-display">{number}</span>
        <span>{kicker}</span>
      </div>
      <h2 className="text-4xl sm:text-5xl font-extrabold text-ink-900 mt-4 leading-[1.25]">{title}</h2>
      {intro && <p className="text-[15px] text-slate-600 leading-[1.9] mt-3">{intro}</p>}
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

      {/* ============ 1. HERO: full-bleed Riyadh photo, ink overlay ============ */}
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-14">

          {/* Document register line */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/20 pb-3 text-[13px] text-slate-300">
            <span className="font-bold text-white">{officeConfig.brandName}</span>
            <span>المملكة العربية السعودية</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 items-center">

            <div className="lg:col-span-7 text-right">
              <Entrance delay={0.05}>
                <p className="flex items-center gap-2.5 text-[13px] font-bold text-white">
                  <span className="w-2 h-2 bg-emerald-500 shrink-0" />
                  مكتب هندسي معتمد في جميع أنحاء المملكة العربية السعودية
                </p>
              </Entrance>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.4rem] font-black text-white leading-[1.25] mt-6">
                <Entrance delay={0.15} className="block">
                  <span className="block">من صك العقار إلى المخططات والرخصة،</span>
                </Entrance>
                <Entrance delay={0.3} className="block">
                  <span className="block text-brass-300">بخطوات هندسية واضحة وموثوقة</span>
                </Entrance>
              </h1>

              <Entrance delay={0.45}>
                <p className="text-[15px] sm:text-lg text-slate-200 leading-[1.95] max-w-2xl mt-6">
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
                </div>
              </Entrance>

              <Entrance delay={0.7}>
                <div className="mt-9 pt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-300 border-t border-white/20">
                  <span className="font-bold text-slate-100 flex items-center gap-1.5">
                    <PhoneIcon size={14} className="text-brass-400" />
                    <span>الاتصال الهاتفي المباشر:</span>
                  </span>
                  <a href={getPhoneLink(0)} className="text-white hover:text-brass-300 transition-colors tnum font-bold" dir="ltr">
                    {officeConfig.phone.display}
                  </a>
                  {officeConfig.secondaryPhone && (
                    <a href={getPhoneLink(1)} className="text-white hover:text-brass-300 transition-colors tnum font-bold" dir="ltr">
                      {officeConfig.secondaryPhone.display}
                    </a>
                  )}
                </div>
              </Entrance>
            </div>

            <Entrance delay={0.4} className="lg:col-span-5">
              <div className="bg-paper text-slate-800 border-t-4 border-brass-500 shadow-2xl">
                <NajdiBand tone="rgba(154,122,51,0.6)" className="opacity-80" />
                <dl className="text-sm px-6 sm:px-7 py-5">
                  <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                    <dt className="text-slate-500">المهندس المشرف</dt>
                    <dd className="font-bold text-ink-900">{officeConfig.engineerName}، {officeConfig.engineerTitle}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                    <dt className="text-slate-500">الاعتماد الفني</dt>
                    <dd className="font-bold text-ink-900">كود البناء السعودي SBC معتمد</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-slate-500">منصات التقديم</dt>
                    <dd className="font-bold text-ink-900">بلدي، ناجز، سلامة</dd>
                  </div>
                </dl>
                <div className="grid grid-cols-3 gap-px bg-line border-t border-line">
                  {[photos.drafting, photos.engineersPlans, photos.compoundAerial].map((p) => (
                    <div key={p.src} className="relative h-20 sm:h-24 overflow-hidden">
                      <Image src={p.src} alt={p.alt} fill sizes="20vw" className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </Entrance>

          </div>
        </div>

        {/* Stat band with animated counters */}
        <div className="relative bg-ink-950/90 border-t border-white/10 overflow-hidden">
          <div className="absolute inset-0 opacity-60">
            <StarLattice className="w-full h-full" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="py-8 px-4 sm:px-6 border-white/10 odd:border-l lg:border-l lg:last:border-l-0 text-right"
                >
                  <Counter
                    value={s.value}
                    className="tnum font-display block text-5xl sm:text-6xl font-black text-white leading-none"
                  />
                  <span className="block text-[13px] text-slate-300 mt-3 leading-relaxed">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. CLAIMS REGISTER ============ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="doc-kicker mb-2">
          <span className="tnum font-display">02</span>
          <span>سجل الخدمات</span>
        </div>
        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-12" gap={0.07}>
          {claimsRegister.map((item, i) => {
            const Icon = item.icon;
            return (
              <Item key={i}>
                <div className="flex items-center gap-3.5 border-b border-line py-4 text-right">
                  <span className="tnum font-display text-sm font-bold text-slate-300 w-7 shrink-0">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="w-9 h-9 border border-line bg-white flex items-center justify-center text-brass-700 shrink-0">
                    <Icon size={16} />
                  </span>
                  <span className="text-[15px] font-semibold text-slate-700">{item.text}</span>
                </div>
              </Item>
            );
          })}
        </Stagger>
      </section>

      {/* ============ 3. SERVICE CAROUSEL ============ */}
      <section className="py-6 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <AutoServiceCarousel />
        </Reveal>
      </section>

      {/* ============ 4. PHOTO BREAK BAND + FIELD GALLERY ============ */}
      <section className="mt-8">
        <div className="relative h-[380px] sm:h-[460px] overflow-hidden bg-ink-950">
          <Image
            src={photos.siteFoundation.src}
            alt={photos.siteFoundation.alt}
            fill
            sizes="100vw"
            className="object-cover kenburns"
          />
          <div className="absolute inset-0 bg-ink-950/45" />
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-end pb-10">
            <Reveal>
              <span className="doc-kicker !text-brass-300 mb-3">
                <span>سجل الخدمات</span>
              </span>
              <p className="font-display text-3xl sm:text-5xl font-black text-white leading-[1.35] max-w-3xl">
                رفع مساحي دقيق بأجهزة RTK و Total Station
              </p>
            </Reveal>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-10">
          <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" gap={0.1}>
            {galleryItems.map(({ slug, photo }) => {
              const svc = getServiceBySlug(slug);
              if (!svc) return null;
              return (
                <Item key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="group block relative h-44 sm:h-52 overflow-hidden border border-ink-900 bg-ink-950 focus:outline-none"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.08]"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-ink-950/85 backdrop-blur-[2px] text-white text-[12px] sm:text-[13px] font-bold px-3 py-2.5 flex items-center justify-between gap-2">
                      <span className="leading-snug">{svc.title}</span>
                      <ArrowLeftIcon size={13} className="text-brass-400 shrink-0 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </Link>
                </Item>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ============ 5. PROPERTY FINDER ============ */}
      <section id="property-finder" className="py-12 sm:py-16 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal>
          <PropertyFinder />
        </Reveal>
      </section>

      {/* ============ 6. SERVICE INDEX ============ */}
      <section id="services-index" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      {/* ============ 7. OUTPUT SPECIMENS ============ */}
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
          <ServiceShowcase />
        </Reveal>
      </section>

      {/* ============ 8. DOCUMENT SPECIMENS ============ */}
      <section className="py-12 sm:py-16 bg-paper-deep/60 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHead
              number="05"
              kicker="دليل الخدمات الهندسية والمساحية"
              title="المستندات الأولية المطلوبة"
            />
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8" gap={0.12}>
            {documentSpecimens.map((slug, i) => {
              const svc = getServiceBySlug(slug);
              if (!svc) return null;
              return (
                <Item key={slug} className={i === 1 ? "md:-rotate-[0.7deg]" : i === 2 ? "md:rotate-[0.7deg]" : ""}>
                  <article className="bg-white border border-line-strong shadow-[0_18px_40px_-24px_rgba(10,17,32,0.45)] h-full flex flex-col transition-transform duration-500 hover:rotate-0 hover:-translate-y-1.5">
                    <NajdiBand tone="rgba(154,122,51,0.55)" className="opacity-80" />
                    <div className="p-6 flex flex-col flex-1">
                      <span className="text-[11px] font-semibold text-brass-700 border border-line px-2 py-0.5 self-start">
                        {svc.categoryName}
                      </span>
                      <h3 className="text-lg font-extrabold text-ink-900 mt-3 leading-snug">{svc.title}</h3>
                      <div className="border-t border-line mt-4 pt-2 flex-1">
                        {svc.preliminaryDocs.slice(0, 4).map((doc, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 py-2.5 border-b border-line text-[13px] text-slate-700">
                            <span className="w-5 h-5 border border-line-strong bg-paper flex items-center justify-center shrink-0 mt-0.5">
                              <CheckIcon size={12} className="text-brass-700" />
                            </span>
                            <span className="leading-[1.85]">{doc}</span>
                          </div>
                        ))}
                      </div>
                      <Link
                        href={`/services/${slug}`}
                        className="inline-flex items-center gap-1.5 mt-5 text-xs font-bold text-ink-900 hover:text-brass-700 transition-colors group"
                      >
                        <span>تفاصيل الخدمة</span>
                        <ArrowLeftIcon size={13} className="text-brass-600 transition-transform group-hover:-translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                </Item>
              );
            })}
          </Stagger>

          <Reveal delay={0.1}>
            <p className="text-[13px] text-slate-600 mt-8 bg-brass-50 border-r-2 border-brass-600 p-4 leading-[1.9] max-w-3xl">
              <strong className="text-ink-900">ملاحظة استرشادية: </strong>
              المستندات المذكورة مبدئية، وقد تطلب الأمانة أو الجهة المنظمة مستندات إضافية بحسب موقع العقار ونوع المعاملة.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ 9. PROCESS ============ */}
      <section id="process" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            number="06"
            kicker="آلية تنفيذ المعاملات"
            title="مسار إنجاز المعاملة من الصك إلى الاعتماد"
            intro="أربعة مراحل واضحة المعالم ومنظمة تفصّل دور العميل والمكتب الهندسي والجهة الرسمية."
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 text-right" gap={0.14}>
          {[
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
          ].map((phase) => (
            <Item key={phase.n}>
              <div className="border-t-2 border-ink-900 pt-4">
                <span className="tnum font-display text-[2.6rem] font-black text-brass-600 block leading-none">{phase.n}</span>
                <h3 className="text-base font-bold text-ink-900 mt-3">{phase.t}</h3>
                <p className="text-[13px] text-slate-600 leading-[1.9] mt-1.5">{phase.d}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </section>

      {/* ============ 10. PROFESSIONAL STANDARDS ============ */}
      <section id="trust" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <Reveal>
          <SectionHead
            number="07"
            kicker="المعايير المهنية"
            title="النزاهة الفنية والشفافية مع العميل"
            intro="إيضاح الواقع النظامي للمعاملة البلدية دون وعود غير واقعية أو تقديرات تخمينية."
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8 text-right" gap={0.12}>
          {[
            {
              n: "المعيار الأول",
              t: "التوافق مع كود البناء السعودي SBC",
              d: "إعداد وتدقيق المخططات الإنشائية والمعمارية وفق اشتراطات الكود المعتمد لتفادي الملاحظات البلدية أثناء المراجعة.",
            },
            {
              n: "المعيار الثاني",
              t: "شفافية الأتعاب والرسوم",
              d: "تحديد الأتعاب الهندسية بوضوح مسبق، مع الفصل بين أتعاب المكتب والرسوم البلدية الحكومية التي يسددها المالك عبر سداد.",
            },
            {
              n: "المعيار الثالث",
              t: "التقدير الواقعي للمدد",
              d: "لا نطلق وعوداً غير مسؤولة بالقبول الفوري أو بمدد إنجاز حكومية ثابتة خارج نطاق صلاحيات المكتب الهندسي؛ نلتزم بالدقة والمتابعة المهنية.",
            },
          ].map((item) => (
            <Item key={item.n}>
              <div className="border-t border-line-strong pt-4">
                <span className="text-[13px] font-bold text-brass-700 block">{item.n}</span>
                <h3 className="text-base font-bold text-ink-900 mt-2">{item.t}</h3>
                <p className="text-[13px] text-slate-600 leading-[1.9] mt-1.5">{item.d}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </section>

      {/* ============ 11. FAQ ============ */}
      <section id="faq" className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <Reveal>
          <SectionHead
            number="08"
            kicker="إجابات واضحة ومسؤولة"
            title="الأسئلة الشائعة حول المعاملات الهندسية"
          />
        </Reveal>
        <FaqAccordion items={generalFaqs} />
      </section>

      {/* ============ 12. INQUIRY FORM ============ */}
      <section className="py-12 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <Reveal>
          <InquiryForm />
        </Reveal>
      </section>

    </div>
  );
}
