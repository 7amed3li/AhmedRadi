import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllServices, getServiceBySlug } from "@/data/servicesData";
import { officeConfig, buildWhatsAppLink, getPhoneLink, SITE_URL } from "@/config/officeConfig";
import InquiryForm from "@/components/InquiryForm";
import FaqAccordion from "@/components/FaqAccordion";
import ServiceCard from "@/components/ServiceCard";
import { getServiceVisual } from "@/components/EngineeringVisuals";
import { FigurePlate } from "@/components/Pattern";
import {
  PhoneIcon,
  WhatsAppIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  CheckIcon,
  MinusIcon,
} from "@/components/Icons";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((s) => ({
    slug: s.slug,
  }));
}

const serviceSeoKeywords: Record<string, string[]> = {
  "building-license": [
    "إصدار رخصة بناء",
    "رخصة بناء بلدي",
    "مكتب هندسي لرخص البناء",
    "شروط رخصة البناء السكني والتجاري",
    "كود البناء السعودي رخص",
    "مخططات معمارية وإنشائية معتمدة",
    "استخراج رخصة بناء فيلا",
    "مكتب هندسي معتمد بالرياض",
    "عقد مقاولة وإشراف هندسي بلدي",
    "تأمين العيوب الخفية رخصة بناء",
    "تكلفة إصدار رخصة البناء في السعودية",
    "منصة بلدي رخص بناء",
  ],
  "land-fencing-license": [
    "رخصة تسوير أرض فضاء",
    "تسوير الأراضي الفضاء بلدي",
    "غرامة عدم تسوير الأرض الفضاء",
    "مخطط تسوير واجهات معتمد",
    "شروط تسوير الأراضي الفضاء",
    "مكتب هندسي تسوير أراضي",
    "إصدار رخصة تسوير فورية بلدي",
    "تسوير أراضي الرياض والمناطق",
    "لائحة تسوير الأراضي وزارة البلديات",
  ],
  "cadastral-report": [
    "إصدار تقرير مساحي",
    "تقرير مساحي بلدي إلكتروني",
    "تقرير مساحي لفرز أرض",
    "تقرير مساحي لدمج عقار",
    "سعر التقرير المساحي بلدي",
    "مكتب مساحة معتمد بلدي",
    "استخراج تقرير مساحي بالرياض",
    "الرفع المساحي لإصدار رخصة بناء",
    "تقرير مساحي بصك إلكتروني",
  ],
  "land-surveying": [
    "رفع مساحي",
    "مكتب رفع مساحي معتمد",
    "رفع مساحي طبوغرافي",
    "جهاز GPS RTK مساحة",
    "مسح أراضي ومخططات",
    "حساب كميات الحفر والردم",
    "مهندس مساحة الرياض",
    "مخططات كنتورية وطبوغرافية",
    "شبكات الرصد المساحي",
  ],
  "survey-benchmarks": [
    "تثبيت ركائز الأرض",
    "تحديد حدود الأرض المساحية",
    "ركائز مساحية معتمدة",
    "تحديد زوايا وأركان الأرض",
    "إحداثيات الأرض الرسمية",
    "منع التعدي على حدود العقار",
    "مكتب مساحة لتثبيت الركائز بالرياض",
  ],
  "occupancy-certificate": [
    "شهادة إتمام بناء",
    "شهادة إشغال بلدي",
    "إطلاق التيار الكهربائي",
    "شروط شهادة إتمام البناء",
    "كشف هندسي لإتمام البناء",
    "شهادة إشغال سكني وتجاري",
    "مكتب هندسي لإصدار شهادة الإتمام",
    "كهرباء المبنى الجديد بلدي",
    "مطابقة كود البناء لإشغال العقار",
  ],
  "renew-building-license": [
    "تجديد رخصة بناء",
    "رخصة بناء منتهية الصلاحية",
    "طريقة تجديد رخصة البناء بلدي",
    "رسوم تجديد رخصة البناء",
    "تمديد رخصة بناء منتهية",
    "مكتب هندسي لتجديد الرخص في السعودية",
  ],
  "modify-building-license": [
    "تعديل رخصة بناء",
    "إضافة دور في رخصة البناء",
    "تعديل المخططات الهندسية المعمارية",
    "إضافة ملحق علوي أو أرضي",
    "تعديل واجهات رخصة البناء",
    "كود البناء لتعديل الرخص",
  ],
  "deed-update": [
    "تحديث الصكوك الورقية",
    "تحديث صك قديم ناجز",
    "تحويل الصك الورقي إلى إلكتروني",
    "مطابقة صك الملكية بالواقع الميداني",
    "تحديث الصكوك البورصة العقارية",
    "إثبات مساحة وأبعاد الصك القديم",
  ],
  "correct-building-status": [
    "تصحيح وضع مبنى قائم",
    "تصحيح الارتدادات البلدية",
    "رخصة مبنى بدون ترخيص",
    "تقرير السلامة الإنشائية للمباني",
    "تسوية مخالفات البناء بلدي",
    "مكتب هندسي لتصحيح وضع عقار قائم",
  ],
  "residential-to-commercial": [
    "تحويل من سكني إلى تجاري",
    "تحويل رخصة بناء لسكني تجاري",
    "شروط فتح نشاط تجاري في عقار سكني",
    "مواقف السيارات للاستخدام التجاري",
    "تعديل استخدام العقار بلدي",
  ],
  "civil-defense-services": [
    "مخططات الدفاع المدني سلامة",
    "ترخيص الدفاع المدني للمنشآت",
    "اعتماد مخطط السلامة والوقاية من الحريق",
    "مكتب هندسي معتمد للدفاع المدني",
    "شبكات الإطفاء والإنذار سلامة",
  ],
};

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "الخدمة غير موجودة",
    };
  }

  const baseUrl = SITE_URL.replace(/\/+$/, "");
  const keywords = serviceSeoKeywords[slug] || [
    service.title,
    "مكتب هندسي معتمد",
    "كود البناء السعودي",
    "منصة بلدي",
    "أحمد راضي للاستشارات الهندسية",
  ];

  const fullTitle = `${service.title} في السعودية | ${officeConfig.brandName}`;

  return {
    title: {
      absolute: fullTitle,
    },
    description: service.metaDescription,
    keywords,
    alternates: {
      canonical: `${baseUrl}/services/${service.slug}`,
    },
    openGraph: {
      title: fullTitle,
      description: service.metaDescription,
      url: `${baseUrl}/services/${service.slug}`,
      siteName: officeConfig.brandName,
      locale: "ar_SA",
      type: "article",
      images: [
        {
          url: `${baseUrl}/logo-clean.webp`,
          width: 800,
          height: 800,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: service.metaDescription,
      images: [`${baseUrl}/logo-clean.webp`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "geo.region": "SA",
      "geo.placename": "Saudi Arabia",
    },
  };
}

/** A numbered document section: heavy rule, section number, title. */
function DocSection({
  number,
  title,
  intro,
  children,
}: {
  number: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="reveal">
      <div className="border-t-2 border-ink-900 pt-4 mb-5 flex items-baseline gap-4">
        <span className="tnum font-display text-xl font-black text-brass-600 shrink-0">{number}</span>
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-ink-900">{title}</h2>
          {intro && <p className="text-[13px] text-slate-500 mt-1 leading-[1.9]">{intro}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const allServices = getAllServices();
  const relatedServices = service.relatedServiceSlugs
    .map((sSlug) => allServices.find((s) => s.slug === sSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const serviceWhatsAppLink = buildWhatsAppLink(service.whatsappMessage);
  const baseUrl = SITE_URL.replace(/\/+$/, "");

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "الرئيسية",
            "item": `${baseUrl}/`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "الخدمات",
            "item": `${baseUrl}/services`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": service.title,
            "item": `${baseUrl}/services/${service.slug}`
          }
        ]
      },
      {
        "@type": "Service",
        "@id": `${baseUrl}/services/${service.slug}#service`,
        "name": service.title,
        "description": service.shortDescription,
        "provider": {
          "@type": "ProfessionalService",
          "name": officeConfig.brandName,
          "url": baseUrl
        },
        "areaServed": {
          "@type": "Country",
          "name": "Saudi Arabia"
        }
      },
      ...(service.processSteps && service.processSteps.length > 0 ? [{
        "@type": "HowTo",
        "name": `خطوات وإجراءات ${service.title} في السعودية`,
        "description": service.shortDescription,
        "step": service.processSteps.map((step) => ({
          "@type": "HowToStep",
          "position": step.stepNumber,
          "name": step.title,
          "text": `${step.actor}: ${step.description}`,
          "url": `${baseUrl}/services/${service.slug}#step-${step.stepNumber}`
        }))
      }] : []),
      ...(service.faqs && service.faqs.length > 0 ? [{
        "@type": "FAQPage",
        "mainEntity": service.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }] : [])
    ]
  };

  return (
    <div className="bg-paper min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Document header */}
      <section className="border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">

          <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-[13px] text-slate-500 mb-8">
            <Link href="/" className="hover:text-ink-900 transition-colors">الرئيسية</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-ink-900 transition-colors">دليل الخدمات</Link>
            <span>/</span>
            <span className="text-brass-700 font-medium">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <span className="inline-block px-3 py-1 text-xs font-semibold bg-ink-900 text-white">
                {service.categoryName}
              </span>

              <h1 className="text-3xl sm:text-[2.6rem] font-black text-ink-900 leading-[1.3] mt-4">
                {service.title}
              </h1>

              <p className="text-[15px] sm:text-base text-slate-600 leading-[1.95] max-w-3xl mt-4">
                {service.problemIntro}
              </p>

              <div className="pt-6 flex flex-wrap items-center gap-3">
                <a
                  href={serviceWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
                >
                  <WhatsAppIcon size={16} className="text-brass-400" />
                  <span>استفسار واتساب عن المعاملة</span>
                </a>

                <a
                  href={getPhoneLink()}
                  className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-bold bg-white text-ink-900 hover:bg-mist border border-line-strong transition-colors"
                >
                  <PhoneIcon size={15} className="text-brass-600" />
                  <span>اتصال مباشر</span>
                </a>
              </div>
            </div>

            {/* Transaction data sheet */}
            <div className="lg:col-span-4">
              <div className="border border-line-strong bg-white">
                <h3 className="font-bold text-ink-900 text-sm border-b-2 border-ink-900 px-5 py-3.5">
                  ملخص الخدمة
                </h3>
                <p className="text-sm text-slate-600 leading-[1.9] px-5 py-4">
                  {service.shortDescription}
                </p>
                <dl className="border-t border-line px-5 py-3.5 text-[13px] space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-slate-500">القسم</dt>
                    <dd className="font-semibold text-ink-900 text-left">{service.categoryName}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-slate-500">الجهة المرجعية</dt>
                    <dd className="font-semibold text-ink-900 text-left">{service.officialSource?.name || "الجهات البلدية والمنصات الرسمية"}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Document body */}
      <section className="py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            <div className="lg:col-span-8 space-y-12">

              <FigurePlate number="01" caption="مخطط توضيحي لاشتراطات المعاملة">
                {getServiceVisual(service.category, "w-full h-56 sm:h-72")}
              </FigurePlate>

              <DocSection number="01" title="نطاق عمل المكتب الهندسي">
                <p className="text-sm text-slate-600 mb-5 leading-[1.9]">
                  يقوم المكتب بإجراء الفحص الهندسي والمساحي الميداني، إعداد وتدقيق المخططات، والرفع عبر المنصات المعتمدة وفق كود البناء السعودي:
                </p>
                <div className="border-t border-line">
                  {service.officeScope.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 py-3 border-b border-line text-sm text-slate-700">
                      <CheckCircleIcon size={16} className="text-brass-600 shrink-0 mt-1" />
                      <span className="leading-[1.9]">{item}</span>
                    </div>
                  ))}
                </div>
              </DocSection>

              <DocSection number="02" title="الفئات المستفيدة من الخدمة">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line text-sm text-slate-700">
                  {service.targetAudience.map((aud, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-4 bg-white">
                      <CheckIcon size={15} className="text-brass-600 shrink-0 mt-1" />
                      <span className="leading-[1.9]">{aud}</span>
                    </div>
                  ))}
                </div>
              </DocSection>

              <DocSection
                number="03"
                title="خطوات المعاملة والأدوار المتبادلة"
                intro="توضيح دور العميل ودور المكتب الهندسي ودور الجهة الحكومية المنظمة."
              >
                <div className="overflow-x-auto border border-line-strong bg-white">
                  <table className="w-full text-sm min-w-[560px]">
                    <thead>
                      <tr className="bg-ink-900 text-white text-right">
                        <th className="px-4 py-3 font-bold w-20">المرحلة</th>
                        <th className="px-4 py-3 font-bold">الخطوة والشرح</th>
                        <th className="px-4 py-3 font-bold w-44">المسؤول</th>
                      </tr>
                    </thead>
                    <tbody>
                      {service.processSteps.map((step) => (
                        <tr key={step.stepNumber} id={`step-${step.stepNumber}`} className="border-t border-line align-top">
                          <td className="px-4 py-4">
                            <span className="tnum font-display text-xl font-black text-brass-600">
                              {step.stepNumber.toString().padStart(2, "0")}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="font-bold text-ink-900 block">{step.title}</span>
                            <span className="text-slate-600 leading-[1.9] block mt-1">{step.description}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-block text-[11px] font-semibold px-2.5 py-1 border ${
                              step.actor === "المكتب الهندسي"
                                ? "bg-ink-900 text-white border-ink-900"
                                : "bg-paper text-slate-700 border-line-strong"
                            }`}>
                              {step.actor}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </DocSection>

              <DocSection number="04" title="المستندات الأولية المطلوبة">
                <p className="text-[13px] text-slate-600 mb-4 bg-brass-50 border-r-2 border-brass-600 p-4 leading-[1.9]">
                  <strong className="text-ink-900">ملاحظة استرشادية: </strong>
                  المستندات المذكورة مبدئية، وقد تطلب الأمانة أو الجهة المنظمة مستندات إضافية بحسب موقع العقار ونوع المعاملة.
                </p>
                <div className="border-t border-line">
                  {service.preliminaryDocs.map((doc, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 py-2.5 border-b border-line text-sm text-slate-700">
                      <span className="w-5 h-5 border border-line-strong bg-white flex items-center justify-center shrink-0 mt-0.5">
                        <CheckIcon size={12} className="text-brass-700" />
                      </span>
                      <span className="leading-[1.9]">{doc}</span>
                    </div>
                  ))}
                </div>
              </DocSection>

              <DocSection number="05" title="العوامل المحددة للمدة والتكلفة">
                <div className="border-t border-line">
                  {service.costAndTimeFactors.map((factor, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 py-3 border-b border-line text-sm text-slate-600">
                      <MinusIcon size={14} className="text-brass-600 shrink-0 mt-1.5" />
                      <span className="leading-[1.9]">{factor}</span>
                    </div>
                  ))}
                </div>
              </DocSection>

              {service.officialSource && (
                <DocSection number="06" title="المرجع الحكومي المعتمد">
                  <div className="bg-ink-950 text-white p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-bold text-[15px] text-white">
                        {service.officialSource.name}
                      </h3>
                      <p className="text-[13px] text-slate-300 leading-[1.9]">
                        {service.officialSource.description}
                      </p>
                    </div>
                    <a
                      href={service.officialSource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.06] text-white text-xs font-bold hover:bg-white/[0.12] border border-white/20 transition-colors shrink-0"
                    >
                      <span>زيارة المنصة الرسمية</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  </div>
                </DocSection>
              )}

              {service.faqs && service.faqs.length > 0 && (
                <DocSection number={service.officialSource ? "07" : "06"} title={`الأسئلة الشائعة حول ${service.title}`}>
                  <FaqAccordion items={service.faqs} />
                </DocSection>
              )}

            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">

              <div className="bg-white border border-line-strong p-6 space-y-4">
                <span className="text-[13px] font-bold text-brass-700 block">
                  استشارة مباشرة للمعاملة
                </span>
                <h3 className="font-extrabold text-ink-900 text-lg border-b-2 border-ink-900 pb-3">
                  التواصل المباشر مع المكتب
                </h3>
                <p className="text-[13px] text-slate-500 leading-[1.9]">
                  أرسل صورة الصك أو رقم المخطط عبر واتساب لمراجعة المسار الفني والبلدي المناسب.
                </p>

                <div className="space-y-2 pt-1">
                  <a
                    href={serviceWhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
                  >
                    <WhatsAppIcon size={16} className="text-brass-400" />
                    <span>واتساب عن {service.title}</span>
                  </a>

                  <a
                    href={getPhoneLink(0)}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-white text-ink-900 hover:bg-mist border border-line-strong transition-colors"
                  >
                    <PhoneIcon size={15} className="text-brass-600" />
                    <span dir="ltr" className="tnum">{officeConfig.phone.display}</span>
                  </a>

                  {officeConfig.secondaryPhone && (
                    <a
                      href={getPhoneLink(1)}
                      className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-white text-ink-900 hover:bg-mist border border-line-strong transition-colors"
                    >
                      <PhoneIcon size={15} className="text-brass-600" />
                      <span dir="ltr" className="tnum">{officeConfig.secondaryPhone.display}</span>
                    </a>
                  )}
                </div>
              </div>

              <InquiryForm defaultServiceSlug={service.slug} />

            </aside>

          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div className="mt-16">
              <div className="border-t-2 border-ink-900 pt-4 mb-7 flex items-baseline gap-4">
                <span className="tnum font-display text-xl font-black text-brass-600 shrink-0">
                  {service.officialSource ? "08" : "07"}
                </span>
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-ink-900">
                    خدمات هندسية ومساحية مرتبطة
                  </h2>
                  <p className="text-[13px] text-slate-500 mt-1">
                    معاملات وإجراءات تكميلية قد تحتاج إليها:
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8">
                {relatedServices.map((rel) => (
                  <ServiceCard
                    key={rel.slug}
                    service={rel}
                    index={allServices.findIndex((s) => s.slug === rel.slug)}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
