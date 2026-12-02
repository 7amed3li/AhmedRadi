import React from "react";
import { officeConfig, buildWhatsAppLink, getPhoneLink } from "@/config/officeConfig";
import EditorialServiceIndex from "@/components/EditorialServiceIndex";
import ServiceShowcase from "@/components/ServiceShowcase";
import PropertyFinder from "@/components/PropertyFinder";
import FaqAccordion from "@/components/FaqAccordion";
import InquiryForm from "@/components/InquiryForm";
import AutoServiceCarousel from "@/components/AutoServiceCarousel";
import { BuildingLicenseVisual } from "@/components/EngineeringVisuals";
import { FigurePlate, StarLattice } from "@/components/Pattern";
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
      <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-900 mt-4">{title}</h2>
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

      {/* ============ 1. HERO: a document cover page ============ */}
      <section className="border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12">

          {/* Document register line */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3 text-[13px] text-slate-500">
            <span className="font-bold text-ink-900">{officeConfig.brandName}</span>
            <span>المملكة العربية السعودية</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10">

            <div className="lg:col-span-7 text-right">
              <p className="flex items-center gap-2.5 text-[13px] font-bold text-ink-900">
                <span className="w-2 h-2 bg-emerald-600 shrink-0" />
                مكتب هندسي معتمد في جميع أنحاء المملكة العربية السعودية
              </p>

              <h1 className="text-[2.1rem] sm:text-5xl lg:text-[3.3rem] font-black text-ink-900 leading-[1.3] mt-5">
                من صك العقار إلى المخططات والرخصة، بخطوات هندسية واضحة وموثوقة
              </h1>

              <p className="text-[15px] sm:text-base text-slate-600 leading-[1.95] max-w-2xl mt-6">
                بإشراف المهندس الاستشاري <strong className="font-bold text-ink-900">{officeConfig.engineerName}</strong>. إعداد وتدقيق المخططات الإنشائية والمعمارية، رخص الإنشاء والتسوير، الرفع المساحي والتقارير المعتمدة، وتصحيح أوضاع المباني وفق كود البناء السعودي ومنصة بلدي.
              </p>

              <div className="pt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="#property-finder"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors group"
                >
                  <span>حدّد حالة عقارك الآن</span>
                  <ArrowLeftIcon size={14} className="text-brass-400 transition-transform group-hover:-translate-x-1" />
                </a>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold bg-white text-slate-900 hover:bg-mist border border-line-strong transition-colors"
                >
                  <WhatsAppIcon size={16} className="text-emerald-600" />
                  <span>تواصل عبر واتساب</span>
                </a>
              </div>

              <div className="mt-9 pt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-500 border-t border-line">
                <span className="font-bold text-slate-700 flex items-center gap-1.5">
                  <PhoneIcon size={14} className="text-brass-600" />
                  <span>الاتصال الهاتفي المباشر:</span>
                </span>
                <a href={getPhoneLink(0)} className="text-ink-900 hover:text-brass-700 transition-colors tnum font-bold" dir="ltr">
                  {officeConfig.phone.display}
                </a>
                {officeConfig.secondaryPhone && (
                  <a href={getPhoneLink(1)} className="text-ink-900 hover:text-brass-700 transition-colors tnum font-bold" dir="ltr">
                    {officeConfig.secondaryPhone.display}
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <FigurePlate
                number="01"
                caption="قطاع مبنى سكني: الملحق العلوي والارتداد النظامي 2.00م وفق كود البناء SBC"
              >
                <BuildingLicenseVisual className="w-full h-64 sm:h-72" />
              </FigurePlate>

              <dl className="mt-6 text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
                  <dt className="text-slate-500">المهندس المشرف</dt>
                  <dd className="font-bold text-ink-900">{officeConfig.engineerName}، {officeConfig.engineerTitle}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
                  <dt className="text-slate-500">الاعتماد الفني</dt>
                  <dd className="font-bold text-ink-900">كود البناء السعودي SBC معتمد</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
                  <dt className="text-slate-500">منصات التقديم</dt>
                  <dd className="font-bold text-ink-900">بلدي، ناجز، سلامة</dd>
                </div>
              </dl>
            </div>

          </div>
        </div>

        {/* Stat band */}
        <div className="relative bg-ink-950 text-white overflow-hidden">
          <div className="absolute inset-0">
            <StarLattice className="w-full h-full" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="py-7 px-4 sm:px-6 border-white/10 odd:border-l lg:border-l lg:last:border-l-0 text-right"
                >
                  <span dir="ltr" className="tnum font-display block text-4xl sm:text-[2.6rem] font-black text-white leading-none">
                    {s.value}
                  </span>
                  <span className="block text-[13px] text-slate-300 mt-2.5 leading-relaxed">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 2. CLAIMS REGISTER (replaces the marquee ticker) ============ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="doc-kicker mb-2">
          <span className="tnum font-display">02</span>
          <span>سجل الخدمات</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {claimsRegister.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex items-center gap-3.5 border-b border-line py-3.5 text-right">
                <span className="tnum font-display text-sm font-bold text-slate-300 w-7 shrink-0">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <span className="w-8 h-8 border border-line bg-white flex items-center justify-center text-brass-700 shrink-0">
                  <Icon size={15} />
                </span>
                <span className="text-sm font-semibold text-slate-700">{item.text}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============ 3. SERVICE CAROUSEL ============ */}
      <section className="py-6 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <AutoServiceCarousel />
      </section>

      {/* ============ 4. PROPERTY FINDER ============ */}
      <section id="property-finder" className="py-10 sm:py-14 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 reveal">
        <PropertyFinder />
      </section>

      {/* ============ 5. SERVICE INDEX ============ */}
      <section id="services-index" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <SectionHead
            number="03"
            kicker="دليل الخدمات الهندسية والمساحية"
            title="المعاملات البلدية والمساحية المعتمدة"
            intro="اضغط على أي خدمة لاستعراض نطاق العمل الفني، المستندات المبدئية، ومسار التقديم عبر المنصات الحكومية."
          />
        </div>
        <EditorialServiceIndex />
      </section>

      {/* ============ 6. OUTPUT SPECIMENS ============ */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <div className="reveal">
          <SectionHead
            number="04"
            kicker="المخططات والمواصفات التنفيذية"
            title="نماذج المخرجات الهندسية والمساحية"
            intro="تصفح نماذج المخططات والاشتراطات الفنية المعتمدة لكل نوع من أنواع المعاملات."
          />
        </div>
        <div className="reveal">
          <ServiceShowcase />
        </div>
      </section>

      {/* ============ 7. PROCESS ============ */}
      <section id="process" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <div className="reveal">
          <SectionHead
            number="05"
            kicker="آلية تنفيذ المعاملات"
            title="مسار إنجاز المعاملة من الصك إلى الاعتماد"
            intro="أربعة مراحل واضحة المعالم ومنظمة تفصّل دور العميل والمكتب الهندسي والجهة الرسمية."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 text-right">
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
            <div key={phase.n} className="border-t-2 border-ink-900 pt-4 reveal">
              <span className="tnum font-display text-[2rem] font-black text-brass-600 block leading-none">{phase.n}</span>
              <h3 className="text-base font-bold text-ink-900 mt-3">{phase.t}</h3>
              <p className="text-[13px] text-slate-600 leading-[1.9] mt-1.5">{phase.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ 8. PROFESSIONAL STANDARDS ============ */}
      <section id="trust" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <div className="reveal">
          <SectionHead
            number="06"
            kicker="المعايير المهنية"
            title="النزاهة الفنية والشفافية مع العميل"
            intro="إيضاح الواقع النظامي للمعاملة البلدية دون وعود غير واقعية أو تقديرات تخمينية."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8 text-right">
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
            <div key={item.n} className="border-t border-line-strong pt-4 reveal">
              <span className="text-[13px] font-bold text-brass-700 block">{item.n}</span>
              <h3 className="text-base font-bold text-ink-900 mt-2">{item.t}</h3>
              <p className="text-[13px] text-slate-600 leading-[1.9] mt-1.5">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ 9. FAQ ============ */}
      <section id="faq" className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <div className="reveal">
          <SectionHead
            number="07"
            kicker="إجابات واضحة ومسؤولة"
            title="الأسئلة الشائعة حول المعاملات الهندسية"
          />
        </div>
        <FaqAccordion items={generalFaqs} />
      </section>

      {/* ============ 10. INQUIRY FORM ============ */}
      <section className="py-12 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-line">
        <div className="reveal">
          <InquiryForm />
        </div>
      </section>

    </div>
  );
}
