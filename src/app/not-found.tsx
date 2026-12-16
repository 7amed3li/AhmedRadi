import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "الصفحة المطلوبة غير موجودة",
  description:
    "عذراً، قد يكون الرابط الذي طلبته قد تغير أو تم نقله. يمكنك العودة للصفحة الرئيسية أو تصفح دليل الخدمات الهندسية.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-paper px-4 py-16 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <span className="tnum font-display text-7xl font-black text-ink-900 block">٤٠٤</span>
        <div className="border-t-2 border-ink-900 w-16 mx-auto" />
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">
          الصفحة المطلوبة غير موجودة
        </h1>
        <p className="text-sm text-slate-600 leading-[1.9]">
          عذراً، قد يكون الرابط الذي طلبته قد تغير أو تم نقله. يمكنك العودة للصفحة الرئيسية أو تصفح دليل الخدمات الهندسية.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link prefetch={false}
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-ink-900 text-white text-xs font-bold hover:bg-ink-800 transition-colors group"
          >
            <span>الصفحة الرئيسية</span>
            <ArrowLeftIcon size={14} className="transition-transform group-hover:-translate-x-1" />
          </Link>
          <Link prefetch={false}
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-line-strong text-slate-800 text-xs font-bold hover:bg-mist transition-colors"
          >
            <span>دليل الخدمات</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
