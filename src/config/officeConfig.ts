/**
 * ملف الإعدادات المركزي لمكتب أحمد راضي للاستشارات الهندسية
 * -------------------------------------------------------------
 * تنبيه للمطور:
 * - لا تضع بيانات وهمية للزوار.
 * - إذا كانت الحقول فارغة (مثل رقم الترخيص أو العنوان المادي)، يقوم الموقع تلقائياً بإخفاء الأقسام المرتبطة بها حتى يتم تأكيدها.
 * - البيانات أدناه مستخرجة مبدئياً من بطاقة المكتب وتعتبر غير مؤكدة حتى يراجعها المهندس أحمد.
 */

export interface OfficeConfig {
  // الرابط الرسمي للموقع
  siteUrl: string;
  
  // البيانات الأساسية
  engineerName: string;
  engineerTitle: string;
  brandName: string;
  legalOfficeName?: string; // الاسم القانوني للمكتب (فارغ حتى يتم تأكيده)
  
  // الاتصال والتواصل
  phone: {
    display: string;
    raw: string;
    international: string;
    isConfirmed: boolean; // هل تم التحقق من استقبال المكالمات والرسائل؟
  };
  whatsapp: {
    number: string; // صيغة دولية بدون علامة + (مثال: 966546525091)
    defaultMessage: string;
    isConfirmed: boolean;
  };
  
  // التراخيص والاعتمادات الرسمية
  verification: {
    engineeringLicenseNumber?: string; // رقم ترخيص المكتب الهندسي
    classificationNumber?: string;     // رقم شهادة التصنيف
    councilMembershipNumber?: string;  // رقم عضوية الهيئة السعودية للمهندسين
    officialVerificationUrl?: string; // رابط رسمي في منصة بلدي أو الهيئة
    isVerifiedAndActive: boolean;      // يفعّل فقط بعد مراجعة المستندات الرسمية
  };
  
  // النطاق الجغرافي والمقر
  location: {
    city?: string;                     // المدينة الرئيسية (تظهر بعد التأكيد)
    serviceRegions: string[];          // المناطق المخدومة
    physicalAddress?: string;          // العنوان الفعلي (لا يُعرض إذا لم يكن مناسباً للاستقبال)
    googleMapsUrl?: string;            // رابط الخريطة
    showAddressOnSite: boolean;        // حماية الخصوصية ومقر الاستقبال
  };
  
  // أوقات العمل والرد
  workingHours?: {
    days?: string;
    hours?: string;
    responseEstimate?: string;         // مثل: "الرد عادة خلال ساعات العمل الرسمية"
    showHoursOnSite: boolean;
  };

  // سياسة الأسعار والمدد
  pricingPolicy: {
    showPricingRange: boolean;
    note: string;
  };

  // رابط QR الوارد في البطاقة (مفحوص ومتحقق منه)
  verifiedQrDestinationUrl?: string;
}

export const officeConfig: OfficeConfig = {
  siteUrl: "https://www.ahmedradi.top",
  engineerName: "أحمد راضي",
  engineerTitle: "مهندس استشاري",
  brandName: "مكتب أحمد راضي للاستشارات الهندسية",
  // الاسم القانوني يترك فارغاً حتى تزويده
  legalOfficeName: "",

  // رقم التواصل الوحيد للمكتب (واتساب فقط). أكد المهندس أحمد في
  // 2026-12-03 أن الرقم السابق خارج الخدمة، فحُذف من الموقع بالكامل.
  phone: {
    display: "+966 54 652 5091",
    raw: "0546525091",
    international: "+966546525091",
    isConfirmed: true,
  },

  whatsapp: {
    number: "966546525091",
    defaultMessage: "السلام عليكم، أود الاستفسار عن الخدمات الهندسية والمساحية في مكتبكم الموقر.",
    isConfirmed: true,
  },

  verification: {
    // تترك فارغة للمطور، وتخفى تلقائياً من الواجهة العامة لمنع أي ادعاء غير مثبت
    engineeringLicenseNumber: "",
    classificationNumber: "",
    councilMembershipNumber: "",
    officialVerificationUrl: "",
    isVerifiedAndActive: false, // لا تفعّل إلا بعد استلام الأرقام والروابط الرسمية
  },

  location: {
    city: "المملكة العربية السعودية",
    serviceRegions: ["الرياض", "جميع مناطق المملكة بحسب نوع المعاملة"],
    physicalAddress: "", // مخفي لأن العنوان الفعلي لم يؤكد بعد لاستقبال المراجعين
    googleMapsUrl: "",
    showAddressOnSite: false,
  },

  workingHours: {
    days: "السبت - الخميس",
    hours: "٩:٠٠ ص - ٩:٠٠ م",
    responseEstimate: "يتم الرد على رسائل واتساب خلال ساعات العمل",
    showHoursOnSite: true,
  },

  pricingPolicy: {
    showPricingRange: false,
    note: "يتم تحديد الأتعاب الهندسية بوضوح وشفافية بعد مراجعة موقع الأرض أو رخصة البناء ونوع المعاملة المطلوبة، بدون أي التزامات مسبقة.",
  },

  verifiedQrDestinationUrl: "", // يترك فارغاً حتى فحص وجهة الرمز الأصلي
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || officeConfig.siteUrl;

/**
 * دالة مساعدة لبناء رابط واتساب مباشر برسالة مخصصة
 */
/** Structured triage fields appended to every prefilled WhatsApp
 *  message so the first reply can judge coverage and scope without
 *  four manual questions. Skipped when the message already carries
 *  them (the inquiry form builds its own structured summary). */
const WHATSAPP_TRIAGE_FIELDS =
  "\n\nالمدينة والحي:\nنوع الصك:\nمساحة الأرض:\nالغرض من الخدمة:";

export function buildWhatsAppLink(customMessage?: string): string {
  const base = `https://wa.me/${officeConfig.whatsapp.number}`;
  const raw = customMessage || officeConfig.whatsapp.defaultMessage;
  const message = raw.includes("نوع الصك:")
    ? raw
    : `${raw}${WHATSAPP_TRIAGE_FIELDS}`;
  return `${base}?text=${encodeURIComponent(message)}`;
}

