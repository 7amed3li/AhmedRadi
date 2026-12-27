import React from "react";
import Link from "next/link";
import { officeConfig, buildWhatsAppLink } from "@/config/officeConfig";
import { WhatsAppIcon, ArrowLeftIcon } from "@/components/Icons";

/**
 * Dated official-deadline notices (27 Dec 2026 cycle).
 * Facts are attributed to their official source in the text itself.
 * The white-land notice must be removed or updated after 31 Dec 2026.
 * No office fee, licence number or service claim is made here:
 * the office does not claim to execute the cadastral registration,
 * and fencing is never presented as an exemption from the white-land fee.
 */

function NoticeShell({
  kicker,
  title,
  children,
  whatsappMessage,
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
  whatsappMessage: string;
}) {
  return (
    <section
      aria-label={title}
      className="border-2 border-brass-600 bg-white px-5 py-6 sm:px-7 text-right"
    >
      <p className="text-[12px] font-bold text-brass-700">{kicker}</p>
      <h2 className="text-xl sm:text-2xl font-extrabold text-ink-900 leading-[1.5] mt-2">
        {title}
      </h2>
      <div className="text-[15px] text-slate-700 leading-[1.95] mt-3 space-y-3">
        {children}
      </div>
      <div className="pt-5 flex flex-wrap items-center gap-3">
        <a
          href={buildWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="font-data inline-flex items-center gap-2 px-6 py-3 text-[13px] font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
        >
          <WhatsAppIcon size={16} />
          <span>استفسار واتساب</span>
        </a>
        <a
          href={`tel:${officeConfig.phone.international}`}
          dir="ltr"
          className="font-data inline-flex items-center gap-2 px-6 py-3 text-[13px] font-bold bg-white text-ink-900 border border-line-strong hover:bg-mist transition-colors"
        >
          <span>{officeConfig.phone.display}</span>
        </a>
      </div>
    </section>
  );
}

export function CadastralRegistrationNotice() {
  return (
    <NoticeShell
      kicker="تنبيه مؤرخ: 27 ديسمبر 2026، بحسب الهيئة العامة للعقار"
      title="التسجيل العيني للعقار بدأ في 27 ديسمبر 2026"
      whatsappMessage="السلام عليكم مهندس أحمد، أود الاستفسار عن تحديث صك عقاري قبل التسجيل العيني."
    >
      <p>
        بدأ التسجيل العيني للعقار في 27 ديسمبر 2026. المرحلة الأولى تشمل
        201,136 قطعة في الرياض ومكة المكرمة والمدينة المنورة وتستمر حتى
        1 أبريل 2027، والمرحلة الثانية تشمل 146,747 قطعة في المدينة
        المنورة وتبوك والمنطقة الشرقية، والمجموع 347,883 قطعة، بحسب ما
        أعلنته الهيئة العامة للعقار. ويشترط للتسجيل صك مستوف للمتطلبات،
        ويتم التسجيل عبر منصة السجل العقاري rer.sa.
      </p>
      <p>
        تحديث الصك خطوة مختلفة عن التسجيل العيني نفسه: التحديث يعالج الصك
        الورقي القديم أو الناقص حتى يصبح مستوفيا، أما التسجيل العيني فهو
        قيد العقار في السجل العقاري عبر المنصة الرسمية. إذا كان صكك ورقيا
        أو يحتاج تحديثا، فابدأ مراجعته مبكرا حتى لا يتعطل تسجيل عقارك.
      </p>
    </NoticeShell>
  );
}

/**
 * Short homepage summary of the cadastral registration start.
 * The full dated notice with the announced areas and plot counts
 * lives on /services/deed-update; this block only routes the
 * homepage visitor there. Registration itself stays on the
 * official platform, the office helps with the deed and surveying
 * steps that come before it.
 */
export function CadastralRegistrationHomeNotice() {
  return (
    <section
      aria-label="بدأ التسجيل العيني للعقار في المناطق المعلنة"
      className="border-2 border-brass-600 bg-white px-5 py-6 sm:px-7 text-right"
    >
      <p className="text-[12px] font-bold text-brass-700">
        تنبيه مؤرخ: 27 ديسمبر 2026، بحسب الهيئة العامة للعقار
      </p>
      <h2 className="text-xl sm:text-2xl font-extrabold text-ink-900 leading-[1.5] mt-2">
        بدأ التسجيل العيني للعقار في المناطق المعلنة
      </h2>
      <p className="text-[15px] text-slate-700 leading-[1.95] mt-3">
        بدأ التسجيل العيني للعقار في 27 ديسمبر 2026 في المناطق المعلنة،
        ويشترط للتسجيل صك مستوف للمتطلبات. التسجيل نفسه يتم عبر منصة
        السجل العقاري، ويساعدك المكتب في مراجعة الصك وخطوات تحديثه
        والرفع المساحي عند الحاجة قبل التقديم.
      </p>
      <div className="pt-5">
        <Link
          href="/services/deed-update"
          className="font-data inline-flex items-center gap-2 px-6 py-3 text-[13px] font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors"
        >
          <span>خطوات تحديث الصك قبل التسجيل العيني</span>
          <ArrowLeftIcon size={14} className="shrink-0" />
        </Link>
      </div>
    </section>
  );
}

export function WhiteLandNotice() {
  return (
    <NoticeShell
      kicker="تنبيه مؤرخ: 27 ديسمبر 2026، بحسب وزارة البلديات والإسكان بتاريخ 1 ديسمبر 2026"
      title="مهلة سداد فواتير الأراضي البيضاء في الرياض تنتهي في 31 ديسمبر 2026"
      whatsappMessage="السلام عليكم مهندس أحمد، أود الاستفسار عن رخصة تسوير أرض فضاء، وعندي فاتورة أراض بيضاء في الرياض."
    >
      <p>
        تنتهي مهلة سداد فواتير رسوم الأراضي البيضاء الصادرة في الرياض في
        31 ديسمبر 2026، بحسب إعلان وزارة البلديات والإسكان بتاريخ
        1 ديسمبر 2026، ولم يعلن عن تمديد للمهلة. إذا عندك أرض فضاء في
        الرياض وصدرت لها فاتورة، راجعها وسددها قبل انتهاء المهلة.
      </p>
      <p>
        تنبيه مهم: تسوير الأرض لا يعفي من رسم الأراضي البيضاء ولا يوقف
        الفاتورة. التسوير معاملة مستقلة برخصة من البلدية، وسداد الرسم
        التزام آخر على مالك الأرض.
      </p>
    </NoticeShell>
  );
}
