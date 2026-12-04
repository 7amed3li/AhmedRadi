"use client";

import React, { useState } from "react";
import { getAllServices } from "@/data/servicesData";
import { officeConfig, buildWhatsAppLink } from "@/config/officeConfig";
import { WhatsAppIcon, CheckCircleIcon, AlertCircleIcon } from "@/components/Icons";

interface InquiryFormProps {
  defaultServiceSlug?: string;
}

const inputClass =
  "w-full px-3.5 py-3 border border-line-strong bg-white text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brass-600 focus:ring-2 focus:ring-brass-500/20 transition-colors";

export default function InquiryForm({ defaultServiceSlug = "" }: InquiryFormProps) {
  const services = getAllServices();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    city: "",
    serviceSlug: defaultServiceSlug,
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.fullName.trim()) {
      setErrorMsg("يرجى إدخال الاسم للتواصل.");
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 9) {
      setErrorMsg("يرجى إدخال رقم هاتف صحيح للتواصل (مثال: ٠٥xxxxxxxx).");
      return;
    }

    const selectedService = services.find((s) => s.slug === formData.serviceSlug);
    const serviceName = selectedService ? selectedService.title : "استشارة هندسية عامة";
    const waText = `طلب استفسار جديد:\n- الاسم: ${formData.fullName}\n- الهاتف: ${formData.phone}\n- المدينة: ${formData.city || "غير محدد"}\n- الخدمة: ${serviceName}\n${formData.notes ? `- تفاصيل: ${formData.notes}` : ""}`;

    setSubmitted(true);

    const forwardUrl = buildWhatsAppLink(waText);
    setTimeout(() => {
      window.open(forwardUrl, "_blank");
    }, 1200);
  };

  return (
    <div id="contact-form" className="bg-white border border-line-strong p-6 sm:p-10">
      <div className="mb-8 text-right border-b-2 border-ink-900 pb-5">
        <span className="font-data text-[13px] font-semibold text-brass-700 block mb-1.5">
          استفسار مباشر
        </span>
        <h3 className="text-2xl sm:text-[1.7rem] font-extrabold text-ink-900">
          طلب مراجعة معاملة هندسية
        </h3>
        <p className="text-sm text-slate-500 mt-2">
          أدخل بيانات العقار وسيقوم المهندس أحمد راضي بالرد وتوضيح المتطلبات الفنية.
        </p>
      </div>

      {submitted ? (
        <div className="bg-paper border border-line p-8 text-right">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 shrink-0 bg-ink-900 flex items-center justify-center text-brass-400">
              <CheckCircleIcon size={22} />
            </div>
            <h4 className="text-lg font-bold text-ink-900">تم استلام استفسارك بنجاح</h4>
          </div>
          <p className="text-sm text-slate-600 leading-[1.9] mt-3">
            شكراً لتواصلك يا أستاذ {formData.fullName}. جاري فتح محادثة واتساب لتأكيد الاستفسار وإرفاق صورة الصك.
          </p>
          <div className="pt-3">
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
            <div className="flex items-center gap-2.5 p-3.5 bg-red-50 text-red-700 text-[13px] border border-red-200">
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
              placeholder="٠٥xxxxxxxx"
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
              placeholder="مثال: الرياض"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className={inputClass}
            />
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
            تُستخدم هذه البيانات للتواصل معك بخصوص طلبك فقط دون أي مشاركة مع أطراف أخرى.
          </p>

          <button
            type="submit"
            className="font-data w-full py-4 px-6 font-bold text-sm bg-ink-900 text-white hover:bg-ink-800 transition-colors inline-flex items-center justify-center gap-2"
          >
            <WhatsAppIcon size={17} />
            إرسال ومتابعة عبر واتساب
          </button>
        </form>
      )}
    </div>
  );
}
