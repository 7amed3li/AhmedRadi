import React from "react";
import { arNum } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { serviceCategories, getAllServices } from "@/data/servicesData";
import { officeConfig, buildWhatsAppLink, SITE_URL } from "@/config/officeConfig";
import ServiceCard from "@/components/ServiceCard";
import { Reveal, WordReveal } from "@/components/anim";
import { ParallaxImg } from "@/components/Parallax";
import LicenseComparison from "@/components/LicenseComparison";
import { categoryPhoto, photos } from "@/data/photos";
import { WhatsAppIcon } from "@/components/Icons";

const baseUrl = SITE_URL.replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "دليل الخدمات الهندسية والمساحية في السعودية | مكتب أحمد راضي",
  },
  description:
    "دليل خدمات مكتب أحمد راضي الهندسية والمساحية في السعودية: رخص البناء والتسوير، التقارير والرفوعات المساحية، شهادات الإشغال، وتحديث الصكوك عبر منصة بلدي.",
  keywords: [
    "مكتب هندسي معتمد",
    "استشارات هندسية ومساحية السعودية",
    "إصدار رخصة بناء بلدي",
    "رخصة تسوير أرض فضاء",
    "تقرير مساحي بلدي إلكتروني",
    "رفع مساحي طبوغرافي GPS",
    "تثبيت ركائز الأرض",
    "شهادة إتمام بناء وإشغال",
    "تجديد رخصة بناء",
    "تعديل رخصة بناء",
    "تحديث الصكوك الورقية ناجز",
    "تصحيح أوضاع المباني",
    "كود البناء السعودي SBC",
    "مكتب هندسي الرياض",
  ],
  alternates: {
    canonical: `${baseUrl}/services`,
  },
  openGraph: {
    title: "دليل الخدمات الهندسية والمساحية في السعودية | مكتب أحمد راضي",
    description: "الدليل الشامل لكافة خدمات رخص البناء والتسوير والتقارير المساحية وشهادات الإشغال.",
    url: `${baseUrl}/services`,
    siteName: officeConfig.brandName,
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: officeConfig.brandName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "دليل الخدمات الهندسية والمساحية في السعودية | مكتب أحمد راضي",
    description: "الدليل الشامل لكافة خدمات رخص البناء والتسوير والتقارير المساحية وشهادات الإشغال.",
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
};

export default function ServicesIndexPage() {
  const allServices = getAllServices();

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "دليل الخدمات الهندسية والمساحية في السعودية",
    "description": "قائمة الخدمات الهندسية والمساحية المعتمدة عبر منصة بلدي وكود البناء السعودي بمكتب أحمد راضي",
    "itemListElement": allServices.map((srv, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": srv.title,
      "url": `${baseUrl}/services/${srv.slug}`
    }))
  };

  return (
    <div className="bg-paper paper-grain min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
      />

      {/* Photo header */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div className="absolute inset-0">
          <Image
            src={photos.compoundAerial.src}
            alt={photos.compoundAerial.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover kenburns"
          />
          <div className="absolute inset-0 bg-ink-950/72" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
          <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-[13px] text-slate-300 mb-8">
            <Link prefetch={false} href="/" className="hover:text-white transition-colors">الرئيسية</Link>
            <span>/</span>
            <span className="font-semibold">دليل الخدمات</span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-[13px] font-semibold text-brass-300 block mb-3">
              الدليل الشامل للخدمات (١٢ خدمة بلدية ومساحية)
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.25]">
              الخدمات الهندسية والمساحية في السعودية
            </h1>
            <p className="text-[15px] sm:text-base text-slate-200 leading-[1.9] mt-4">
              دليل الخدمات الهندسية وفق اشتراطات كود البناء السعودي ومنصة بلدي، مع توضيح نطاق العمل الهندسي والمستندات المطلوبة لكل معاملة. أتعاب المكتب الهندسي اتفاق منفصل عن الرسوم الحكومية في كل خدمة، وتحدد بعد مراجعة المعاملة قبل بدء التنفيذ، فلا تجمع أتعاب المكتب والرسم الحكومي في مبلغ واحد قبل العرض.
            </p>
          </div>
        </div>
      </section>

      {/* Services by category: alternating chapter covers */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {serviceCategories.map((cat, catIdx) => {
          const catServices = cat.serviceSlugs
            .map((slug) => allServices.find((s) => s.slug === slug))
            .filter((s): s is NonNullable<typeof s> => Boolean(s));

          const catPhoto = categoryPhoto[cat.id];
          const countLabel =
            catServices.length === 1
              ? "خدمة واحدة"
              : catServices.length === 2
                ? "خدمتان"
                : `${arNum(catServices.length)} خدمات`;
          const even = catIdx % 2 === 0;

          const coverText = (
            <>
              <span className="display-num text-3xl sm:text-4xl text-brass-400">
                {arNum((catIdx + 1).toString().padStart(2, "0"))}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-black text-white leading-[1.3] mt-3">
                <WordReveal text={cat.title} />
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-200 leading-[1.95] mt-3 max-w-2xl">
                {cat.description}
              </p>
              <span className="inline-block mt-4 text-[12px] font-bold text-white border border-white/35 px-3 py-1 tnum">
                {countLabel}
              </span>
            </>
          );

          return (
            <Reveal key={cat.id} className="mb-12 last:mb-0">
            <div id={cat.id}>
              {even ? (
                <div className="relative overflow-hidden bg-ink-950 mb-6">
                  {catPhoto && (
                    <>
                      <ParallaxImg src={catPhoto.src} alt={catPhoto.alt} sizes="(max-width: 768px) 100vw, 1200px" className="absolute inset-0" />
                      <div className="absolute inset-0 bg-ink-950/68" />
                    </>
                  )}
                  <div className="relative px-5 sm:px-8 py-8 sm:py-11 lg:py-12 max-w-3xl">
                    {coverText}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 bg-ink-950 mb-6 overflow-hidden">
                  <div className="lg:col-span-7 px-5 sm:px-8 py-8 sm:py-11 order-2 lg:order-1">
                    {coverText}
                  </div>
                  {catPhoto && (
                    <div className="relative lg:col-span-5 h-56 lg:h-auto overflow-hidden order-1 lg:order-2">
                      <ParallaxImg src={catPhoto.src} alt={catPhoto.alt} sizes="(max-width: 1024px) 100vw, 42vw" className="absolute inset-0" />
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {catServices.map((service) => (
                  <ServiceCard
                    key={service.slug}
                    service={service}
                    index={allServices.findIndex((s) => s.slug === service.slug)}
                  />
                ))}
              </div>
            </div>
            </Reveal>
          );
        })}
      </section>

      {/* License comparison: the four license services side by side,
          built only from their own data */}
      <section id="license-comparison" className="py-12 sm:py-14 border-t border-line scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-8 text-right">
              <div className="doc-kicker">
                <span>جدول مقارنة</span>
              </div>
              <h2 className="text-[clamp(2rem,4.5vw,3.2rem)] font-black mt-4 leading-[1.25] text-ink-900">
                <WordReveal text="مقارنة رخص البناء والإشغال" />
              </h2>
            </div>
          </Reveal>
          <Reveal>
            <LicenseComparison />
          </Reveal>
        </div>
      </section>

      {/* Direct Contact Callout */}
      <section className="py-10 bg-white border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-right space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-ink-900">
            هل تبحث عن معاملة مخصصة لموقعك؟
          </h2>
          <p className="text-sm text-slate-600 leading-[1.9]">
            تواصل مباشرة مع المهندس أحمد راضي لمراجعة وضع الصك وتحديد المسار النظامي.
          </p>
          <div className="pt-2">
            <a
              href={buildWhatsAppLink("السلام عليكم مهندس أحمد، لدي استفسار عن معاملة خاصة.")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-data inline-flex items-center gap-2 px-7 py-3.5 text-[13px] font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
            >
              <WhatsAppIcon size={16} />
              <span>محادثة واتساب مباشرة</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
