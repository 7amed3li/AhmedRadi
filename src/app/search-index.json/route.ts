import { getAllServices } from "@/data/servicesData";
import { generalFaqs } from "@/data/siteContent";

/* Static search index for the header search. Built once from the
   same documented service data the pages render; the client
   downloads it on first open instead of bundling the full
   services dataset into every page. */

export function GET() {
  const services = getAllServices();
  const entries = [
    { type: "قسم", title: "الرئيسية", snippet: "مكتب أحمد راضي للاستشارات الهندسية والمساحية", href: "/" },
    { type: "قسم", title: "دليل الخدمات", snippet: "الخدمات الهندسية والمساحية في السعودية", href: "/services" },
    { type: "قسم", title: "حدد حالة عقارك", snippet: "مساعد توجيه المعاملة الهندسية", href: "/#property-finder" },
    { type: "قسم", title: "قائمة تجهيز مستندات المعاملة", snippet: "أداة تجهيز المستندات الأولية المطلوبة لأي خدمة", href: "/#checklist" },
    { type: "قسم", title: "آلية العمل", snippet: "مسار إنجاز المعاملة من الصك إلى الاعتماد", href: "/#process" },
    { type: "قسم", title: "المعايير المهنية", snippet: "النزاهة الفنية والشفافية مع العميل", href: "/#trust" },
    { type: "قسم", title: "الأسئلة الشائعة", snippet: "إجابات واضحة ومسؤولة حول المعاملات الهندسية", href: "/#faq" },
    ...services.map((svc) => ({
      type: "خدمة",
      title: svc.title,
      snippet: svc.shortDescription,
      href: `/services/${svc.slug}`,
    })),
    ...generalFaqs.map((faq) => ({
      type: "سؤال شائع",
      title: faq.question,
      snippet: faq.answer,
      href: "/#faq",
    })),
    ...services.flatMap((svc) =>
      (svc.faqs ?? []).map((faq) => ({
        type: "سؤال شائع",
        title: faq.question,
        snippet: svc.title,
        href: `/services/${svc.slug}#faq`,
      })),
    ),
  ];
  return Response.json(entries, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}
