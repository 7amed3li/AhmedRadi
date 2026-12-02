import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { serviceCategories, getAllServices } from "@/data/servicesData";
import { officeConfig, buildWhatsAppLink, SITE_URL } from "@/config/officeConfig";
import ServiceCard from "@/components/ServiceCard";
import { WhatsAppIcon } from "@/components/Icons";

const baseUrl = SITE_URL.replace(/\/+$/, "");

export const metadata: Metadata = {
  title: {
    absolute: "دليل الخدمات الهندسية والمساحية في السعودية | مكتب أحمد راضي معتمد",
  },
  description:
    "الدليل الشامل للخدمات الهندسية والمساحية المعتمدة في المملكة العربية السعودية: رخص البناء، رخص تسوير الأراضي الفضاء، التقارير والرفوعات المساحية، شهادات الإشغال، وتحديث الصكوك عبر منصة بلدي وكود البناء السعودي.",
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
    title: "دليل الخدمات الهندسية والمساحية في السعودية | مكتب أحمد راضي معتمد",
    description: "الدليل الشامل لكافة خدمات رخص البناء والتسوير والتقارير المساحية وشهادات الإشغال.",
    url: `${baseUrl}/services`,
    siteName: officeConfig.brandName,
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: `${baseUrl}/logo-clean.webp`,
        width: 800,
        height: 800,
        alt: officeConfig.brandName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "دليل الخدمات الهندسية والمساحية في السعودية | مكتب أحمد راضي",
    description: "الدليل الشامل لكافة خدمات رخص البناء والتسوير والتقارير المساحية وشهادات الإشغال.",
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
    <div className="bg-paper min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
      />

      {/* Document header */}
      <section className="border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
          <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-[13px] text-slate-500 mb-8">
            <Link href="/" className="hover:text-ink-900 transition-colors">الرئيسية</Link>
            <span>/</span>
            <span className="text-brass-700 font-semibold">دليل الخدمات</span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-[13px] font-semibold text-brass-700 block mb-3">
              الدليل الشامل للخدمات (12 خدمة بلدية ومساحية)
            </span>
            <h1 className="text-3xl sm:text-[2.6rem] font-black text-ink-900 leading-[1.3]">
              الخدمات الهندسية والمساحية في السعودية
            </h1>
            <p className="text-[15px] text-slate-600 leading-[1.9] mt-4">
              دليل الخدمات الهندسية وفق اشتراطات كود البناء السعودي ومنصة بلدي، مع توضيح نطاق العمل الهندسي والمستندات المطلوبة لكل معاملة.
            </p>
          </div>
        </div>
      </section>

      {/* Services by category: numbered document sections */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {serviceCategories.map((cat, catIdx) => {
          const catServices = cat.serviceSlugs
            .map((slug) => allServices.find((s) => s.slug === slug))
            .filter((s): s is NonNullable<typeof s> => Boolean(s));

          return (
            <div key={cat.id} id={cat.id} className="mb-14 last:mb-0">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b-2 border-ink-900 pb-3 mb-7">
                <div className="flex items-baseline gap-4">
                  <span className="tnum font-display text-2xl font-black text-brass-600">
                    {(catIdx + 1).toString().padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-ink-900">
                      {cat.title}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1 max-w-2xl leading-[1.9]">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <span className="text-[13px] font-semibold text-slate-600 border border-line px-3 py-1 shrink-0">
                  {catServices.length} خدمات
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
                {catServices.map((service) => (
                  <ServiceCard
                    key={service.slug}
                    service={service}
                    index={allServices.findIndex((s) => s.slug === service.slug)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Direct Contact Callout */}
      <section className="py-12 bg-white border-t border-line">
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
              className="inline-flex items-center gap-2 px-7 py-3.5 text-[13px] font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
            >
              <WhatsAppIcon size={16} className="text-brass-400" />
              <span>محادثة واتساب مباشرة</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
