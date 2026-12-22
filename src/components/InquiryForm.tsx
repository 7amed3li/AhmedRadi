"use client";

import React, { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { officeConfig, buildWhatsAppLink } from "@/config/officeConfig";
import { WhatsAppIcon, CheckCircleIcon, AlertCircleIcon } from "@/components/Icons";

interface InquiryFormProps {
  services: { slug: string; title: string }[];
  defaultServiceSlug?: string;
}

const inputClass =
  "w-full px-3.5 py-3 border border-line-strong bg-white text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brass-600 focus:ring-2 focus:ring-brass-500/20 transition-colors";

export default function InquiryForm({ services, defaultServiceSlug = "" }: InquiryFormProps) {

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    city: "",
    district: "",
    deedType: "",
    area: "",
    purpose: "",
    serviceSlug: defaultServiceSlug,
    notes: "",
  });

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    if (slug && services.some((s) => s.slug === slug)) {
      setFormData((prev) => ({ ...prev, serviceSlug: slug }));
    }
    // services is a stable server-passed list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [submitted, setSubmitted] = useState(false);
  const [forwardUrl, setForwardUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.fullName.trim()) {
      setErrorMsg("يرجى إدخال الاسم للتواصل.");
      return;
    }
    const phoneLatin = formData.phone.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[\s-]/g, "");
    if (!/^(\+?9665\d{8}|009665\d{8}|05\d{8})$/.test(phoneLatin)) {
      setErrorMsg("يرجى إدخال رقم هاتف صحيح للتواصل (مثال: 05xxxxxxxx).");
      return;
    }

    const selectedService = services.find((s) => s.slug === formData.serviceSlug);
    const serviceName = selectedService ? selectedService.title : "استشارة هندسية عامة";
    const waText = [
      "طلب استفسار جديد:",
      `- الاسم: ${formData.fullName}`,
      `- الهاتف: ${phoneLatin}`,
      `- الخدمة: ${serviceName}`,
      `- المدينة: ${formData.city || "غير محدد"}`,
      `- الحي: ${formData.district || "غير محدد"}`,
      `- نوع الصك: ${formData.deedType || "غير محدد"}`,
      `- مساحة الأرض: ${formData.area || "غير محدد"}`,
      `- الغرض من المعاملة: ${formData.purpose || "غير محدد"}`,
      formData.notes ? `- تفاصيل: ${formData.notes}` : "",
      "سأرفق صورة الصك والموقع في هذه المحادثة.",
    ].filter(Boolean).join("\n");

    track("inquiry_form_submit", { service: formData.serviceSlug || "general" });
    const url = buildWhatsAppLink(waText);
    setForwardUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-white border border-line-strong p-6 sm:p-10">
      <div className="mb-8 text-right border-b-2 border-ink-900 pb-5">
        <span className="font-data text-[13px] font-semibold text-brass-700 block mb-1.5">
          استفسار مباشر
        </span>
        <h3 className="text-2xl sm:text-[1.7rem] font-extrabold text-ink-900">
          طلب مراجعة معاملة هندسية
        </h3>
        <p className="text-sm text-slate-500 mt-2">
          الاسم ورقم الجوال يكفيان للإرسال، وباقي الحقول اختيارية وتساعدنا نرد أسرع. الجمعة إجازة، والرد السبت إلى الخميس ٩ صباحاً إلى ٩ مساءً.
        </p>
      </div>

      {submitted ? (
        <div className="bg-paper border border-line p-8 text-right">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 shrink-0 bg-ink-900 flex items-center justify-center text-brass-400">
              <CheckCircleIcon size={22} />
            </div>
            <h4 className="text-lg font-bold text-ink-900">بقيت خطوة واحدة لإرسال طلبك</h4>
          </div>
          <p className="text-sm text-slate-600 leading-[1.9] mt-3">
            شكراً لتواصلك {formData.fullName}. أكمل الإرسال داخل واتساب حتى يصل طلبك، وأرفق صورة الصك والموقع. الرد خلال ساعات العمل: السبت إلى الخميس ٩ صباحاً إلى ٩ مساءً.
          </p>
          <div className="pt-4 flex flex-wrap items-center gap-4">
            {forwardUrl && (
              <a href={forwardUrl} target="_blank" rel="noopener noreferrer" className="font-data inline-flex items-center gap-2 px-5 py-3 font-bold text-sm bg-ink-900 text-white hover:bg-ink-800 transition-colors">
                <WhatsAppIcon size={16} />
                فتح واتساب وإكمال الإرسال
              </a>
            )}
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-[13px] text-slate-800 underline hover:text-ink-900"
            >
              إرسال استفسار آخر
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 text-right">
          {errorMsg && (
            <div id="inquiry-form-error" role="alert" className="flex items-center gap-2.5 p-3.5 bg-red-50 text-red-700 text-[13px] border border-red-200">
              <AlertCircleIcon size={16} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label htmlFor="fullName" className="block text-[13px] font-bold text-slate-700 mb-2">
              الاسم الكريم <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              required
              placeholder="الاسم الثلاثي"
              autoComplete="name"
              aria-invalid={errorMsg.includes("الاسم") || undefined}
              aria-describedby={errorMsg.includes("الاسم") ? "inquiry-form-error" : undefined}
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-[13px] font-bold text-slate-700 mb-2">
              رقم الجوال <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              required
              dir="ltr"
              placeholder="05xxxxxxxx"
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={errorMsg.includes("رقم هاتف") || undefined}
              aria-describedby={errorMsg.includes("رقم هاتف") ? "inquiry-form-error" : undefined}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`${inputClass} text-right`}
            />
          </div>

          <div>
            <label htmlFor="city" className="block text-[13px] font-bold text-slate-700 mb-2">
              المدينة أو المحافظة
            </label>
            <input
              type="text"
              id="city"
              placeholder="مثال: اسم المدينة"
              autoComplete="address-level2"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="district" className="block text-[13px] font-bold text-slate-700 mb-2">الحي</label>
              <input type="text" id="district" autoComplete="address-level3" placeholder="اسم الحي" value={formData.district} onChange={(e) => setFormData({ ...formData, district: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label htmlFor="deedType" className="block text-[13px] font-bold text-slate-700 mb-2">نوع الصك</label>
              <select id="deedType" value={formData.deedType} onChange={(e) => setFormData({ ...formData, deedType: e.target.value })} className={inputClass}>
                <option value="">اختر نوع الصك</option>
                <option value="صك إلكتروني">صك إلكتروني</option>
                <option value="صك ورقي">صك ورقي</option>
                <option value="لا يوجد صك بعد">لا يوجد صك بعد</option>
              </select>
            </div>
            <div>
              <label htmlFor="area" className="block text-[13px] font-bold text-slate-700 mb-2">مساحة الأرض</label>
              <input type="text" inputMode="numeric" id="area" placeholder="مثال: ٥٠٠ متر مربع" value={formData.area} onChange={(e) => setFormData({ ...formData, area: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label htmlFor="purpose" className="block text-[13px] font-bold text-slate-700 mb-2">الغرض من المعاملة</label>
              <input type="text" id="purpose" placeholder="مثال: إصدار رخصة أو تحديث صك" value={formData.purpose} onChange={(e) => setFormData({ ...formData, purpose: e.target.value })} className={inputClass} />
            </div>
          </div>

          <div>
            <label htmlFor="serviceSlug" className="block text-[13px] font-bold text-slate-700 mb-2">
              نوع الخدمة المطلوبة
            </label>
            <select
              id="serviceSlug"
              value={formData.serviceSlug}
              onChange={(e) => setFormData({ ...formData, serviceSlug: e.target.value })}
              className={inputClass}
            >
              <option value="">اختر الخدمة أو استشارة عامة</option>
              {services.map((svc) => (
                <option key={svc.slug} value={svc.slug}>
                  {svc.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="notes" className="block text-[13px] font-bold text-slate-700 mb-2">
              تفاصيل إضافية عن المعاملة (اختياري)
            </label>
            <textarea
              id="notes"
              rows={3}
              placeholder="مثال: لدي رخصة بناء منتهية وأرغب في تجديدها..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className={inputClass}
            ></textarea>
          </div>

          <p className="text-[13px] text-slate-400">
            تُستخدم هذه البيانات للتواصل معك بخصوص طلبك فقط دون أي مشاركة مع أطراف أخرى. أرفق صورة الصك والموقع داخل واتساب، والرد السبت إلى الخميس ٩ صباحاً إلى ٩ مساءً.
          </p>

          <button
            type="submit"
            className="font-data w-full py-4 px-6 font-bold text-sm bg-ink-900 text-white hover:bg-ink-800 transition-colors inline-flex items-center justify-center gap-2"
          >
            <WhatsAppIcon size={17} />
            إرسال ومتابعة عبر واتساب
          </button>
          <p className="text-[12px] text-slate-500 leading-[1.8]">
            بياناتك تصلنا داخل محادثة واتساب فقط، ولا تحفظ في هذا الموقع.
          </p>
        </form>
      )}
    </div>
  );
}
