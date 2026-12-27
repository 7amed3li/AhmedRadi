import React from "react";
import { arNum } from "@/lib/utils";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllServices, getServiceBySlug } from "@/data/servicesData";
import { officeConfig, buildWhatsAppLink, SITE_URL } from "@/config/officeConfig";
import Image from "next/image";
import LazySection from "@/components/LazySection";
import FaqAccordion from "@/components/FaqAccordion";
import ServiceCard from "@/components/ServiceCard";
import ServiceNav from "@/components/ServiceNav";
import ProcessTimeline from "@/components/ProcessTimeline";
import { Reveal, Entrance, WordReveal } from "@/components/anim";
import { ParallaxImg } from "@/components/Parallax";
import DropCapText from "@/components/DropCap";
import { CadastralRegistrationNotice, WhiteLandNotice } from "@/components/DeadlineNotices";
import MarginNote, { PullQuote } from "@/components/MarginNote";
import BeforeAfter from "@/components/BeforeAfter";
import PrintButton from "@/components/PrintButton";
import {
  photos,
  serviceLeadPhoto,
  categoryGallery,
  categoryPhoto,
  type SitePhoto,
} from "@/data/photos";
import {
  WhatsAppIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  CheckIcon,
  MinusIcon,
  ArrowLeftIcon,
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
    "قرار مساحي",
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

  const seoTitles: Record<string, string> = {
    "building-license": "إصدار رخصة بناء: الرسوم والمتطلبات والمدة | مكتب أحمد راضي",
    "land-fencing-license": "رخصة تسوير أرض فضاء: الرسم والغرامة | مكتب أحمد راضي",
    "renew-building-license": "تجديد رخصة بناء منتهية: الرسوم والمدة | مكتب أحمد راضي",
    "modify-building-license": "تعديل رخصة بناء: الرسوم والمتطلبات والمدة | مكتب أحمد راضي",
    "occupancy-certificate": "شهادة إشغال وإتمام بناء: الرسوم والمتطلبات | مكتب أحمد راضي",
    "residential-to-commercial": "تحويل إلى سكني تجاري: الشروط والمتطلبات | مكتب أحمد راضي",
    "correct-building-status": "تصحيح وضع مبنى قائم: المتطلبات والغرامة | مكتب أحمد راضي",
    "cadastral-report": "قرار مساحي وتقرير مساحي: المتطلبات والمدة | مكتب أحمد راضي",
    "deed-update": "تحديث الصك الورقي: المتطلبات والمدة | مكتب أحمد راضي",
    "civil-defense-services": "ترخيص سلامة الدفاع المدني: رسوم المسارين | مكتب أحمد راضي",
    "land-surveying": "رفع مساحي طبوغرافي ومناسيب: الرسوم والمدة | مكتب أحمد راضي",
    "survey-benchmarks": "تثبيت الركائز المساحية: المتطلبات والمدة | مكتب أحمد راضي",
  };
  const fullTitle = seoTitles[slug] || `${service.title} في السعودية | ${officeConfig.brandName}`;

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
          url: `${baseUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: service.metaDescription,
      images: [`${baseUrl}/og-image.jpg`],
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

/** A numbered document section: heavy rule, section number, title.
 *  Sections own the only numbering on the page; photos are never numbered. */
function DocSection({
  id,
  number,
  title,
  intro,
  children,
}: {
  id: string;
  number: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-36">
      <Reveal>
        <div className="border-t-2 border-ink-900 pt-4 mb-5 flex items-baseline gap-4">
          <span className="tnum text-xl font-bold text-brass-600 shrink-0">{arNum(number)}</span>
          <div>
            <h2 className="text-xl sm:text-[1.4rem] font-extrabold text-ink-900">
              <WordReveal text={title} />
            </h2>
            {intro && <p className="text-sm text-slate-500 mt-1.5 leading-[1.9]">{intro}</p>}
          </div>
        </div>
        {children}
      </Reveal>
    </section>
  );
}

/** Photo gallery strip. Three layouts, chosen per service page so no two
 *  pages arrange their photography the same way. Captions reuse the
 *  service's own category name; photos carry no numbering. */
function PhotoGallery({
  items,
  layout,
  categoryName,
}: {
  items: SitePhoto[];
  layout: "row" | "wide" | "offset";
  categoryName: string;
}) {
  const imgCls =
    "transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]";

  if (layout === "wide") {
    return (
      <Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <figure className="group relative sm:col-span-2 h-60 sm:h-80 overflow-hidden border border-ink-900 bg-ink-950">
            <ParallaxImg src={items[0].src} alt={items[0].alt} sizes="(max-width: 640px) 100vw, 55vw" className="absolute inset-0" imgClassName={imgCls} />
            <figcaption className="absolute bottom-3 right-3 bg-paper/95 text-ink-900 text-[11px] font-bold px-2.5 py-1">
              {categoryName}
            </figcaption>
          </figure>
          <div className="flex flex-col gap-3">
            {items.slice(1).map((p) => (
              <figure key={p.src} className="group relative flex-1 min-h-32 overflow-hidden border border-ink-900 bg-ink-950">
                <ParallaxImg src={p.src} alt={p.alt} sizes="(max-width: 640px) 100vw, 28vw" className="absolute inset-0" imgClassName={imgCls} />
              </figure>
            ))}
          </div>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {items.map((p, i) => (
          <figure
            key={p.src}
            className={`group relative h-52 sm:h-60 overflow-hidden border border-ink-900 bg-ink-950 ${
              layout === "offset" && i === 1 ? "sm:translate-y-5" : ""
            }`}
          >
            <ParallaxImg src={p.src} alt={p.alt} sizes="(max-width: 640px) 100vw, 28vw" className="absolute inset-0" imgClassName={imgCls} />
            {i === 0 && (
              <figcaption className="absolute bottom-3 right-3 bg-paper/95 text-ink-900 text-[11px] font-bold px-2.5 py-1">
                {categoryName}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </Reveal>
  );
}

/** Pull quotes: ONE sentence per service, quoted verbatim from that
 *  service's own introduction, scope or FAQ. Nothing rewritten. */
const pullQuotes: Record<string, string> = {
  "building-license": "أي مشروع بناء يبدأ برخصة نظامية تحمي المالك من المخالفات وتضمن سلامة المنشأة.",
  "land-fencing-license": "فرضت وزارة البلديات والإسكان تسوير الأراضي الفضاء في المحاور والمناطق المستهدفة، تجنباً للغرامات وتحسيناً للمشهد الحضري.",
  "renew-building-license": "صلاحية رخصة البناء تنتهي عادة بعد ٣ سنوات من إصدارها إذا لم تكتمل الأعمال، وعندها لا يمكن استكمال البناء ولا التقديم على شهادة الإشغال.",
  "modify-building-license": "أثناء التنفيذ يقرر كثير من الملاك تعديل تقسيم الفراغات، أو إضافة ملحق، أو تغيير الواجهات أو النظام الإنشائي.",
  "occupancy-certificate": "شهادة إتمام البناء (شهادة الإشغال) هي الوثيقة الرسمية الإلزامية التي تثبت اكتمال المبنى ومطابقته لرخصة البناء وكود البناء السعودي، وبدونها لا يمكن إيصال التيار الكهربائي والمياه أو إشغال المبنى نظامياً.",
  "residential-to-commercial": "تسمح الأمانات بتحويل المباني الواقعة على شوارع معتمدة تجارياً من الاستخدام السكني إلى سكني تجاري أو تجاري، وفق الضوابط البلدية، وبما يرفع العائد الاستثماري للعقار.",
  "correct-building-status": "تتيح مسارات التصحيح البلدية تسوية أوضاع هذه المباني بعد تقييم سلامتها الإنشائية ومطابقتها للمعايير.",
  "cadastral-report": "التقرير المساحي هو المستند الأساسي الإلزامي للبدء في أي معاملة رخصة بناء أو فرز عقار أو تسوير أو نقل ملكية.",
  "deed-update": "ألزمت وزارة العدل تحويل وتحديث الصكوك الورقية القديمة إلى صكوك إلكترونية مسجلة في البورصة العقارية لإجراء أي بيع أو شراء أو رهن أو رخصة.",
  "civil-defense-services": "تشترط المديرية العامة للدفاع المدني ومنصة سلامة استيفاء اشتراطات الوقاية ومكافحة الحريق ومخارج الطوارئ لجميع المنشآت والمباني التجارية والصناعية والتجمعية قبل إصدار رخص التشغيل أو البناء.",
  "land-surveying": "الرفع المساحي المتقن يوثق التضاريس والمناسيب وحدود الملكية توثيقاً يخدم التصميم والتنفيذ.",
  "survey-benchmarks": "تثبيت الركائز المساحية المعتمدة يحفظ الحقوق ويحدد حدود الملكية بدقة هندسية قاطعة.",
};

/** Margin notes: ONE practical warning or condition per service,
 *  quoted verbatim from that service's own FAQ answers or factors. */
const marginNotes: Record<string, string> = {
  "building-license": "أوقات المراجعة لدى أمانات المناطق وشركات فحص الكود والتأمين، وتختلف من أمانة لأخرى.",
  "land-fencing-license": "رخصة التسوير مخصصة فقط لبناء السور الخارجي لحماية الأرض وتحسين المشهد الحضري، ولا تغني عن رخصة البناء الكاملة عند الرغبة في التشييد.",
  "renew-building-license": "يُعتبر العمل بدون رخصة سارية مخالفة بلدية قد تعرض المالك لغرامات إيقاف الأعمال.",
  "modify-building-license": "هذه التعديلات لا بد أن تُعتمد نظامياً، حتى لا تتحول إلى مخالفة تعطّل شهادة الإتمام لاحقاً.",
  "occupancy-certificate": "الأنظمة البلدية الحالية تشترط صدور شهادة إشغال رسمية لإطلاق الخدمات والكهرباء لجميع المباني الحديثة.",
  "residential-to-commercial": "نعم، تتطلب الأنشطة التجارية والمباني السكنية التجارية دراسة متطلبات السلامة ومخارج الطوارئ وفق كود البناء واشتراطات الدفاع المدني.",
  "correct-building-status": "الشرط الأساسي في أي تصحيح هو ألا يمس المبنى خطوط التنظيم أو السلامة الإنشائية أو حقوق الجوار المقررة نظاماً، ويخضع القبول لتقدير الأنظمة البلدية واللجان المختصة.",
  "cadastral-report": "النزول الميداني يكون عادة خلال ٢٤ إلى ٤٨ ساعة من الاتفاق واستكمال التفويض، وتُرفع البيانات على منصة بلدي فور معالجة الإحداثيات مساحياً.",
  "deed-update": "المكتب الهندسي يختص بالجانب الفني والمساحي وإصدار التقرير المساحي ومطابقة الأبعاد، بينما يصدر الصك الإلكتروني رسمياً عبر بوابة وزارة العدل (ناجز / البورصة العقارية).",
  "civil-defense-services": "يقدم المكتب الاستشارات الهندسية ومراجعة المخططات ومطابقتها لكود البناء السعودي ومتطلبات السلامة، ويتم تحديد النطاق التنفيذي النهائي المعتمد بحسب تفاصيل المعاملة وتأكيد المهندس أحمد راضي.",
  "land-surveying": "الخطأ المساحي في بداية المشروع يكلّف صاحبه كثيراً لاحقاً: تعديلات، أو تعدٍّ على الجيران أو على حرم الشارع.",
  "survey-benchmarks": "لأن بناء السور أو حفر القواعد بناءً على تخمين أو قياس يدوي غير دقيق قد يؤدي إلى تعديات مكلفة تتطلب هدم المنشآت المخالفة بأمر البلدية.",
};

const comparedLicenseSlugs = [
  "building-license",
  "modify-building-license",
  "renew-building-license",
  "occupancy-certificate",
];

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const allServices = getAllServices();
  const serviceIndex = allServices.findIndex((s) => s.slug === slug);
  const relatedServices = service.relatedServiceSlugs
    .map((sSlug) => allServices.find((s) => s.slug === sSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const serviceWhatsAppLink = buildWhatsAppLink(service.whatsappMessage);
  const baseUrl = SITE_URL.replace(/\/+$/, "");

  /* Composition variety: three header/gallery arrangements rotate across
     the 12 services, driven by each service's own position and data. */
  const variant = serviceIndex % 3; // 0 = photo band, 1 = split, 2 = ink header
  const leadPhoto = serviceLeadPhoto[slug] || categoryPhoto[service.category];
  const gallery = categoryGallery[service.category] || [];
  const galleryLayout = variant === 0 ? "row" : variant === 1 ? "wide" : "offset";

  /** Before/after colour-treatment comparison, only on the two survey
   *  services whose subject is reading land from above. */
  const beforeAfterBlock =
    slug === "land-surveying" || slug === "cadastral-report" ? (
      <div>
        <span className="doc-kicker mb-4">مقارنة بصرية</span>
        <BeforeAfter photo={photos.compoundAerial} />
      </div>
    ) : null;

  const faqNumber = service.officialSource ? "07" : "06";
  const relatedNumber = service.officialSource ? "08" : "07";

  const navItems = [
    { id: "scope", label: "نطاق العمل" },
    { id: "audience", label: "الفئات المستفيدة" },
    { id: "steps", label: "خطوات المعاملة" },
    { id: "docs", label: "المستندات المطلوبة" },
    { id: "factors", label: "المدة والتكلفة" },
    ...(service.officialSource ? [{ id: "source", label: "المرجع الحكومي" }] : []),
    ...(service.faqs && service.faqs.length > 0
      ? [{ id: "faq", label: "الأسئلة الشائعة" }]
      : []),
    ...(relatedServices.length > 0
      ? [{ id: "related", label: "خدمات مرتبطة" }]
      : []),
  ];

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

  const ctaRow = (dark: boolean) => (
    <div className="pt-6 flex flex-wrap items-center gap-3">
      <a
        href={serviceWhatsAppLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`font-data inline-flex items-center gap-2 px-6 py-3 text-[13px] font-bold transition-colors ${
          dark
            ? "bg-brass-500 text-ink-950 hover:bg-brass-400"
            : "bg-ink-900 text-white hover:bg-ink-800"
        }`}
      >
        <WhatsAppIcon size={16} />
        <span>استفسار واتساب عن المعاملة</span>
      </a>
      <a
        href={`tel:${officeConfig.phone.international}`}
        dir="ltr"
        className={`font-data inline-flex items-center gap-2 px-6 py-3 text-[13px] font-bold transition-colors ${
          dark
            ? "bg-white/10 text-white hover:bg-white/20 border border-white/30"
            : "bg-white text-ink-900 border border-line-strong hover:bg-mist"
        }`}
      >
        <span>{officeConfig.phone.display}</span>
      </a>
    </div>
  );

  /** The service's key facts as one ruled data strip: summary, category,
   *  reference body. Sits directly beneath every header variant. */
  const summaryStrip = (dark: boolean) => (
    <div
      className={`font-data grid grid-cols-1 md:grid-cols-12 border text-right ${
        dark ? "border-white/20 bg-white/[0.05]" : "border-line-strong bg-white"
      }`}
    >
      <div className="md:col-span-6 px-5 py-4">
        <span className={`text-[11px] font-bold block mb-1.5 ${dark ? "text-brass-300" : "text-brass-700"}`}>
          ملخص الخدمة
        </span>
        <p className={`text-sm leading-[1.9] ${dark ? "text-slate-200" : "text-slate-600"}`}>
          {service.shortDescription}
        </p>
      </div>
      <div
        className={`md:col-span-3 px-5 py-4 border-t md:border-t-0 md:border-r ${
          dark ? "border-white/15" : "border-line"
        }`}
      >
        <span className={`text-[11px] font-bold block mb-1.5 ${dark ? "text-brass-300" : "text-brass-700"}`}>
          القسم
        </span>
        <p className={`text-sm font-bold leading-[1.8] ${dark ? "text-white" : "text-ink-900"}`}>
          {service.categoryName}
        </p>
      </div>
      <div
        className={`md:col-span-3 px-5 py-4 border-t md:border-t-0 md:border-r ${
          dark ? "border-white/15" : "border-line"
        }`}
      >
        <span className={`text-[11px] font-bold block mb-1.5 ${dark ? "text-brass-300" : "text-brass-700"}`}>
          الجهة المرجعية
        </span>
        <p className={`text-sm font-bold leading-[1.8] ${dark ? "text-white" : "text-ink-900"}`}>
          {service.officialSource?.name || "الجهات البلدية والمنصات الرسمية"}
        </p>
      </div>
    </div>
  );

  const breadcrumb = (dark: boolean) => (
    <nav aria-label="مسار التنقل" className={`flex items-center gap-2 text-[13px] mb-8 ${dark ? "text-slate-300" : "text-slate-600"}`}>
      <Link prefetch={false} href="/" className={dark ? "hover:text-white transition-colors" : "hover:text-ink-900 transition-colors"}>الرئيسية</Link>
      <span>/</span>
      <Link prefetch={false} href="/services" className={dark ? "hover:text-white transition-colors" : "hover:text-ink-900 transition-colors"}>دليل الخدمات</Link>
      <span>/</span>
      <span className="font-semibold">{service.title}</span>
    </nav>
  );

  return (
    <div className="bg-paper min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* ===== Header, variant 0: headline over the photograph ===== */}
      {variant === 0 && (
        <>
          <section className="relative overflow-hidden bg-ink-950 text-white">
            <div className="absolute inset-0">
              <Image
                src={leadPhoto.src}
                alt={leadPhoto.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover kenburns"
              />
              <div className="absolute inset-0 bg-ink-950/62" />
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 min-h-[26rem] sm:min-h-[32rem] flex flex-col justify-end">
              {breadcrumb(true)}
              <Entrance>
                <span className="inline-block px-3 py-1 text-xs font-semibold bg-brass-500 text-ink-950">
                  {service.categoryName}
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.25] mt-4 max-w-4xl">
                  {service.title}
                </h1>
                <DropCapText
                  text={service.problemIntro}
                  className="text-base sm:text-lg text-slate-200 leading-[1.95] max-w-3xl mt-4"
                />
                {ctaRow(true)}
              </Entrance>
            </div>
          </section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-px pt-5">
            {summaryStrip(false)}
          </div>
        </>
      )}

      {/* ===== Header, variant 1: split, photo panel beside the text ===== */}
      {variant === 1 && (
        <section className="border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
            {breadcrumb(false)}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7">
                <Entrance>
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-ink-900 text-white">
                    {service.categoryName}
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-ink-900 leading-[1.25] mt-4">
                    {service.title}
                  </h1>
                  <DropCapText
                    text={service.problemIntro}
                    className="text-base sm:text-lg text-slate-600 leading-[1.95] max-w-3xl mt-4"
                  />
                  {ctaRow(false)}
                </Entrance>
              </div>
              <Entrance delay={0.15} className="lg:col-span-5">
                <figure className="group relative h-72 lg:h-full lg:min-h-[26rem] overflow-hidden border border-ink-900 bg-ink-950">
                  <ParallaxImg
                    src={leadPhoto.src}
                    alt={leadPhoto.alt}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="absolute inset-0"
                    imgClassName="transition-transform duration-[1600ms] ease-out group-hover:scale-[1.06]"
                  />
                  <figcaption className="absolute bottom-3 right-3 bg-paper/95 text-ink-900 text-[11px] font-bold px-2.5 py-1">
                    {service.categoryName}
                  </figcaption>
                </figure>
              </Entrance>
            </div>
            <div className="mt-8">{summaryStrip(false)}</div>
          </div>
        </section>
      )}

      {/* ===== Header, variant 2: ink band with the photo inside it ===== */}
      {variant === 2 && (
        <section className="relative overflow-hidden bg-ink-950 text-white">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
            {breadcrumb(true)}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <Entrance>
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-brass-500 text-ink-950">
                    {service.categoryName}
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.25] mt-4">
                    {service.title}
                  </h1>
                  <DropCapText
                    text={service.problemIntro}
                    className="text-base sm:text-lg text-slate-200 leading-[1.95] max-w-3xl mt-4"
                  />
                  {ctaRow(true)}
                </Entrance>
              </div>
              <Entrance delay={0.15} className="lg:col-span-5">
                <figure className="group relative h-72 lg:h-96 overflow-hidden border border-white/25 bg-ink-900">
                  <ParallaxImg
                    src={leadPhoto.src}
                    alt={leadPhoto.alt}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="absolute inset-0"
                  />
                </figure>
              </Entrance>
            </div>
            <div className="mt-8">{summaryStrip(true)}</div>
          </div>
        </section>
      )}

      <ServiceNav items={navItems} />

      {(service.slug === "deed-update" || service.slug === "land-fencing-license") && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          {service.slug === "deed-update" ? (
            <CadastralRegistrationNotice />
          ) : (
            <WhiteLandNotice />
          )}
        </div>
      )}

      {/* Document body */}
      <section className="py-9 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            <div className="lg:col-span-8 space-y-9">

              {variant === 0 && (
                <PhotoGallery items={gallery} layout={galleryLayout} categoryName={service.categoryName} />
              )}

              {beforeAfterBlock}

              <DocSection id="scope" number="01" title="نطاق عمل المكتب الهندسي">
                <p className="text-base text-slate-600 mb-5 leading-[1.9]">
                  يقوم المكتب بإجراء الفحص الهندسي والمساحي الميداني، إعداد وتدقيق المخططات، والرفع عبر المنصات المعتمدة وفق كود البناء السعودي:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.officeScope.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 bg-white border border-line-strong text-[0.95rem] text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-20px_rgba(10,17,32,0.4)]"
                    >
                      <span className="w-6 h-6 bg-ink-900 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircleIcon size={13} className="text-brass-400" />
                      </span>
                      <span className="leading-[1.9]">{item}</span>
                    </div>
                  ))}
                </div>
              </DocSection>

              {/* Margin note, inline copy for narrow screens (the sidebar
                  copy below only reads as a margin note on desktop) */}
              {marginNotes[slug] && (
                <div className="lg:hidden">
                  <MarginNote text={marginNotes[slug]} />
                </div>
              )}

              <DocSection id="audience" number="02" title="الفئات المستفيدة من الخدمة">
                <div className="border-t-2 border-ink-900">
                  {service.targetAudience.map((aud, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 py-4 border-b border-line text-base sm:text-lg font-semibold text-ink-900"
                    >
                      <span className="w-7 h-7 bg-brass-500/15 border border-brass-600/40 flex items-center justify-center shrink-0">
                        <CheckIcon size={14} className="text-brass-700" />
                      </span>
                      <span className="leading-[1.85]">{aud}</span>
                    </div>
                  ))}
                </div>
              </DocSection>

              <DocSection
                id="steps"
                number="03"
                title="خطوات المعاملة والأدوار المتبادلة"
                intro="توضيح دور العميل ودور المكتب الهندسي ودور الجهة الحكومية المنظمة."
              >
                <ProcessTimeline steps={service.processSteps} />
              </DocSection>

              {variant === 1 && (
                <PhotoGallery items={gallery} layout={galleryLayout} categoryName={service.categoryName} />
              )}

              {beforeAfterBlock}

              <DocSection id="docs" number="04" title="المستندات الأولية المطلوبة">
                <p className="text-sm text-slate-600 mb-4 bg-brass-50 border-r-2 border-brass-600 p-4 leading-[1.9]">
                  <strong>ملاحظة استرشادية: </strong>
                  المستندات المذكورة مبدئية، وقد تطلب الأمانة أو الجهة المنظمة مستندات إضافية بحسب موقع العقار ونوع المعاملة.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.preliminaryDocs.map((doc, idx) => (
                    <div
                      key={idx}
                      className="relative bg-white border border-line-strong border-t-2 border-t-ink-900 p-4 pt-3.5 text-[0.95rem] text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-20px_rgba(10,17,32,0.4)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="w-5 h-5 border border-line-strong bg-paper flex items-center justify-center shrink-0 mt-0.5">
                          <CheckIcon size={12} className="text-brass-700" />
                        </span>
                        <span className="display-num text-lg text-slate-300">
                          {arNum((idx + 1).toString().padStart(2, "0"))}
                        </span>
                      </div>
                      <p className="leading-[1.9] mt-2">{doc}</p>
                    </div>
                  ))}
                </div>
              </DocSection>

              {variant === 2 && (
                <PhotoGallery items={gallery} layout={galleryLayout} categoryName={service.categoryName} />
              )}

              {beforeAfterBlock}

              <DocSection id="factors" number="05" title="العوامل المحددة للمدة والتكلفة">
                <div className="border-t border-line">
                  {service.costAndTimeFactors.map((factor, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 py-3 border-b border-line text-[0.95rem] text-slate-600">
                      <MinusIcon size={14} className="shrink-0 mt-1.5" />
                      <span className="leading-[1.9]">{factor}</span>
                    </div>
                  ))}
                </div>
              </DocSection>

              {/* One sentence from this service's own text, set large:
                  the pull quote. Verbatim, chosen per service above. */}
              {pullQuotes[slug] && (
                <Reveal>
                  <PullQuote text={pullQuotes[slug]} />
                </Reveal>
              )}

              {service.officialSource && (
                <DocSection id="source" number="06" title="المرجع الحكومي المعتمد">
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
                      className="font-data inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.06] text-white text-xs font-bold hover:bg-white/[0.12] border border-white/20 transition-colors shrink-0"
                    >
                      <span>زيارة المنصة الرسمية</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  </div>
                </DocSection>
              )}

              {service.faqs && service.faqs.length > 0 && (
                <DocSection id="faq" number={faqNumber} title={`الأسئلة الشائعة حول ${service.title}`}>
                  <FaqAccordion items={service.faqs} />
                </DocSection>
              )}

            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-36">

              {marginNotes[slug] && (
                <div className="hidden lg:block">
                  <MarginNote text={marginNotes[slug]} />
                </div>
              )}

              <div className="bg-white border border-line-strong border-t-4 border-t-brass-500 p-6 space-y-4 shadow-[0_20px_36px_-24px_rgba(10,17,32,0.35)]">
                <span className="text-[13px] font-bold text-brass-700 block">
                  استشارة مباشرة للمعاملة
                </span>
                <h3 className="font-extrabold text-ink-900 text-lg border-b-2 border-ink-900 pb-3">
                  التواصل المباشر مع المكتب
                </h3>
                <p className="text-[13px] text-slate-600 leading-[1.9]">
                  أرسل صورة الصك أو رقم المخطط عبر واتساب لمراجعة المسار الفني والبلدي المناسب.
                </p>

                <div className="space-y-2 pt-1">
                  <a
                    href={serviceWhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-data w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
                  >
                    <WhatsAppIcon size={16} />
                    <span>واتساب عن {service.title}</span>
                  </a>

                  <a
                    href={serviceWhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-data tap w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-white text-ink-900 hover:bg-mist border border-line-strong transition-colors"
                  >
                    <WhatsAppIcon size={15} />
                    <span className="tnum" dir="ltr">{officeConfig.phone.display}</span>
                  </a>

                  <a
                    href={`/?service=${service.slug}#contact-form`}
                    className="font-data tap w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-white text-ink-900 hover:bg-mist border border-line-strong transition-colors"
                  >
                    <span>نموذج طلب عن {service.title}</span>
                  </a>

                  <p className="text-[12px] text-slate-500 leading-[1.8]">
                    ساعات العمل السبت إلى الخميس ٩ صباحاً إلى ٩ مساءً بتوقيت السعودية، والجمعة إجازة.
                  </p>

                  <PrintButton label="اطبع ملخص الخدمة" />
                </div>
              </div>

              <LazySection
                name="inquiry"
                heading="طلب مراجعة معاملة هندسية"
                services={getAllServices().map((svc) => ({
                  slug: svc.slug,
                  title: svc.title,
                }))}
                defaultServiceSlug={service.slug}
              />

            </aside>

          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div id="related" className="mt-12 scroll-mt-36">
              <div className="border-t-2 border-ink-900 pt-4 mb-6 flex items-baseline gap-4">
                <span className="tnum text-xl font-bold text-brass-600 shrink-0">
                  {arNum(relatedNumber)}
                </span>
                <div>
                  <h2 className="text-xl sm:text-[1.4rem] font-extrabold text-ink-900">
                    خدمات هندسية ومساحية مرتبطة
                  </h2>
                  <p className="text-[13px] text-slate-600 mt-1">
                    معاملات وإجراءات تكميلية قد تحتاج إليها:
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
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

      {/* License comparison link, only on the four compared pages */}
      {comparedLicenseSlugs.includes(slug) && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <Reveal>
            <div className="bg-brass-50 border border-brass-600/40 border-r-4 border-r-brass-600 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[12px] font-bold text-brass-700 block mb-1">جدول مقارنة الرخص</span>
                <p className="text-sm text-slate-600 leading-[1.9]">
                  قارن رخصة البناء والتعديل والتجديد وشهادة الإشغال جنباً إلى جنب: الغرض والمستندات والجهة المرجعية.
                </p>
              </div>
              <Link prefetch={false}
                href="/services#license-comparison"
                className="tap inline-flex items-center gap-2 px-5 py-3 bg-ink-900 text-white text-xs font-bold hover:bg-ink-800 transition-colors shrink-0"
              >
                <span>عرض جدول المقارنة</span>
                <ArrowLeftIcon size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      )}

      {/* Print-only service summary sheet (hidden on screen; the global
          print stylesheet lifts it onto a clean A4 page) */}
      <div className="print-summary" dir="rtl">
        <p style={{ fontSize: "11px", color: "#666", marginBottom: "4px" }}>{officeConfig.brandName}</p>
        <p style={{ fontSize: "22px", fontWeight: 900, marginBottom: "6px" }}>{service.title}</p>
        <p style={{ fontSize: "12.5px", lineHeight: 1.9, marginBottom: "16px" }}>{service.shortDescription}</p>

        <h2 style={{ fontSize: "15px", fontWeight: 800, margin: "14px 0 8px" }}>المستندات الأولية المطلوبة</h2>
        <ul style={{ fontSize: "12.5px", lineHeight: 2, paddingInlineStart: "18px" }}>
          {service.preliminaryDocs.map((doc, i) => (
            <li key={i}>☐ {doc}</li>
          ))}
        </ul>

        <h2 style={{ fontSize: "15px", fontWeight: 800, margin: "14px 0 8px" }}>خطوات المعاملة</h2>
        <ol style={{ fontSize: "12.5px", lineHeight: 2, paddingInlineStart: "18px" }}>
          {service.processSteps.map((step, i) => (
            <li key={i}>
              {step.title} ({step.actor})
            </li>
          ))}
        </ol>

        <h2 style={{ fontSize: "15px", fontWeight: 800, margin: "14px 0 8px" }}>العوامل المحددة للمدة والتكلفة</h2>
        <ul style={{ fontSize: "12.5px", lineHeight: 2, paddingInlineStart: "18px" }}>
          {service.costAndTimeFactors.map((factor, i) => (
            <li key={i}>{factor}</li>
          ))}
        </ul>

        <div style={{ borderTop: "1.5px solid #0a1120", marginTop: "20px", paddingTop: "10px", fontSize: "12px", lineHeight: 2 }}>
          <p>
            واتساب: <span dir="ltr">{officeConfig.phone.display}</span>
            {officeConfig.workingHours?.showHoursOnSite &&
              ` | أوقات العمل: ${officeConfig.workingHours.days}، ${officeConfig.workingHours.hours}`}
          </p>
          <p>نطاق الخدمة: {officeConfig.location.city}</p>
        </div>
      </div>

      {/* Closing band: every service page ends with weight, not a tail */}
      <section className="bg-ink-950 text-white border-t-2 border-brass-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl">
                <span className="text-[12px] font-bold text-brass-300 block mb-3">
                  {service.title}
                </span>
                <p className="font-display text-2xl sm:text-4xl font-black leading-[1.45]">
                  تواصل مباشرة مع المهندس أحمد راضي لمراجعة وضع الصك وتحديد المسار النظامي.
                </p>
              </div>
              <div className="shrink-0 space-y-3">
                <a
                  href={serviceWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap inline-flex items-center gap-3 text-white hover:text-brass-300 transition-colors"
                >
                  <WhatsAppIcon size={26} className="shrink-0" />
                  <span className="tnum text-2xl sm:text-3xl font-bold" dir="ltr">
                    {officeConfig.phone.display}
                  </span>
                </a>
                <a
                  href={serviceWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-data inline-flex items-center gap-2 px-7 py-3.5 text-[13px] font-bold bg-brass-500 text-ink-950 hover:bg-brass-400 transition-colors"
                >
                  <WhatsAppIcon size={16} />
                  <span>استفسار واتساب عن المعاملة</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
