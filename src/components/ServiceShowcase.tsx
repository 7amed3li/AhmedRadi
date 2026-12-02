"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BuildingLicenseVisual,
  SurveyingVisual,
  FencingVisual,
  OccupancyVisual,
  DeedUpdateVisual,
  CivilDefenseVisual,
} from "@/components/EngineeringVisuals";
import { FigurePlate } from "@/components/Pattern";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { ArrowLeftIcon, WhatsAppIcon, CheckCircleIcon } from "@/components/Icons";

interface ShowcaseTab {
  id: string;
  label: string;
  title: string;
  description: string;
  slug: string;
  deliverables: string[];
  visualComponent: React.ReactNode;
  figureCaption: string;
}

export default function ServiceShowcase() {
  const tabs: ShowcaseTab[] = [
    {
      id: "building",
      label: "رخص البناء والإنشاء",
      title: "إصدار وتدقيق رخص البناء وفق كود البناء السعودي",
      description: "إعداد وتدقيق المخططات الهندسية المتكاملة (معماري، إنشائي، كهربائي، وميكانيكي) ومطابقة متطلبات العزل والتأمين الإلزامي عبر منصة بلدي.",
      slug: "building-license",
      deliverables: [
        "مخططات معمارية وإنشائية تنفيذية معتمدة",
        "مطابقة كود البناء السعودي واشتراطات العزل الحراري",
        "رفع ومتابعة المعاملة الهندسية في منصة بلدي",
      ],
      visualComponent: <BuildingLicenseVisual className="w-full h-64 sm:h-80" />,
      figureCaption: "قطاع وواجهة مبنى سكني بالارتدادات النظامية ومنسوب الصفر",
    },
    {
      id: "surveying",
      label: "الرفع والمساحة الطبوغرافية",
      title: "رفع مساحي دقيق وتثبيت الركائز بأجهزة RTK ومحطات الرصد",
      description: "تحديد إحداثيات ومناسيب الأراضي وخطوط الكنتور بدقة متناهية، ومطابقة حدود الصك الإلكتروني على الطبيعة لمنع أي تداخل مع المجاورين.",
      slug: "cadastral-report",
      deliverables: [
        "تقرير مساحي معتمد إلكترونياً عبر منصة بلدي",
        "تحديد وتثبيت الركائز المساحية وزوايا الأرض الأربعة",
        "تسليم ملفات مساحية رقمية بصيغة CAD وGIS جاهزة للتصميم",
      ],
      visualComponent: <SurveyingVisual className="w-full h-64 sm:h-80" />,
      figureCaption: "رصد طبوغرافي بمحطة الرصد والركيزة المساحية على نظام WGS84",
    },
    {
      id: "fencing",
      label: "تسوير الأراضي الفضاء",
      title: "استخراج رخص تسوير الأراضي الفضاء وتجنب الغرامات",
      description: "إعداد مخططات التسوير المعتمدة ونماذج الواجهات البلدية للأراضي الواقعة على الشوارع والمحاور التجارية المستهدفة نظامياً.",
      slug: "land-fencing-license",
      deliverables: [
        "مطابقة أبعاد الأرض ومحيط السور مع الصك الشرعي",
        "إعداد نموذج الواجهة ومخطط السور المطابق للبلدية",
        "إصدار رخصة التسوير النظامية عبر منصة بلدي",
      ],
      visualComponent: <FencingVisual className="w-full h-64 sm:h-80" />,
      figureCaption: "واجهة سور نظامي على شارع تجاري بارتفاع معتمد من الأمانة",
    },
    {
      id: "occupancy",
      label: "شهادات الإشغال وإتمام البناء",
      title: "الكشف الميداني الهندسي لإطلاق التيار الكهربائي",
      description: "معاينة المبنى المنفذ ومطابقة الارتدادات والواجهات وتدقيق شهادات العزل الحراري لاعتماد شهادة الإشغال وإشعار شركة الكهرباء.",
      slug: "occupancy-certificate",
      deliverables: [
        "فحص ميداني لمطابقة المنفذ مع رخصة البناء",
        "تدقيق شهادة العزل الحراري المعتمدة من الكهرباء",
        "إصدار التقرير الفني النهائي لاعتماد شهادة الإشغال",
      ],
      visualComponent: <OccupancyVisual className="w-full h-64 sm:h-80" />,
      figureCaption: "شهادة إشغال معتمدة وبنود الفحص قبل إطلاق التيار الكهربائي",
    },
    {
      id: "deeds",
      label: "تحديث الصكوك الورقية",
      title: "المطابقة المساحية لتحويل الصكوك الورقية القديمة إلى إلكترونية",
      description: "رفع ومطابقة أطوال وحدود الأراضي القديمة بالواقع الميداني، وإصدار التقرير المساحي المطلوب للإفراغ في البورصة العقارية وبوابة ناجز.",
      slug: "deed-update",
      deliverables: [
        "مراجعة أطوال الصك القديم ومطابقتها على الطبيعة",
        "إصدار تقرير مساحي معتمد مخصص لتحديث الصكوك",
        "المساندة الفنية في رفع المتطلبات عبر منصة ناجز",
      ],
      visualComponent: <DeedUpdateVisual className="w-full h-64 sm:h-80" />,
      figureCaption: "مطابقة أطوال الصك الورقي بالرفع الميداني قبل التحديث الإلكتروني",
    },
    {
      id: "safety",
      label: "خدمات الدفاع المدني",
      title: "مراجعة مخططات السلامة والوقاية من الحريق",
      description: "التدقيق الهندسي لمسارات الهروب وعروض المخارج ومخططات الإنذار والإطفاء للمنشآت التجارية والمباني بما يتوافق مع منصة سلامة.",
      slug: "civil-defense-services",
      deliverables: [
        "تدقيق اشتراطات كود الحريق وتحديد مسارات الطوارئ",
        "مراجعة مخططات السلامة للمنشآت والأنشطة",
        "المساندة في استيفاء متطلبات منصة سلامة",
      ],
      visualComponent: <CivilDefenseVisual className="w-full h-64 sm:h-80" />,
      figureCaption: "مخطط سلامة: ممرات الهروب ونقاط الإطفاء وشبكة الرش الآلي",
    },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0]);
  const activeIndex = tabs.findIndex((t) => t.id === activeTab.id);

  return (
    <div className="bg-white border border-line-strong p-4 sm:p-8 lg:p-10">

      {/* Tab selector: an index register, not pills */}
      <div className="flex items-stretch gap-px bg-line border border-line overflow-x-auto scrollbar-none mb-8">
        {tabs.map((tab, i) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 min-w-max px-4 py-3 text-[13px] font-bold whitespace-nowrap transition-colors focus:outline-none text-right ${
                isActive ? "bg-ink-900 text-white" : "bg-white text-slate-600 hover:bg-paper hover:text-ink-900"
              }`}
            >
              <span className={`tnum font-display ml-2 ${isActive ? "text-brass-400" : "text-slate-300"}`}>
                {(i + 1).toString().padStart(2, "0")}
              </span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active tab document */}
      <div key={activeTab.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start animate-slide-in">

        <div className="lg:col-span-6 order-2 lg:order-1">
          <FigurePlate number={(activeIndex + 1).toString().padStart(2, "0")} caption={activeTab.figureCaption}>
            {activeTab.visualComponent}
          </FigurePlate>
        </div>

        <div className="lg:col-span-6 space-y-6 order-1 lg:order-2 text-right">
          <span className="text-[13px] font-semibold text-brass-700 block">
            المواصفات الفنية والمخرجات
          </span>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-ink-900 leading-snug">
            {activeTab.title}
          </h3>

          <p className="text-sm text-slate-600 leading-[1.9]">
            {activeTab.description}
          </p>

          <div className="space-y-0 pt-2 border-t border-line">
            <span className="text-[13px] font-bold text-ink-900 block py-3">المخرجات والخدمات المشمولة:</span>
            {activeTab.deliverables.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm text-slate-700 border-t border-line py-3">
                <span className="w-6 h-6 bg-brass-500/12 flex items-center justify-center shrink-0">
                  <CheckCircleIcon size={14} className="text-brass-700" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <Link
              href={`/services/${activeTab.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold bg-ink-900 text-white hover:bg-ink-800 transition-colors group"
            >
              <span>تفاصيل الخدمة والاشتراطات</span>
              <ArrowLeftIcon size={13} className="text-brass-400 transition-transform group-hover:-translate-x-1" />
            </Link>

            <a
              href={buildWhatsAppLink(`السلام عليكم مهندس أحمد، أود الاستفسار عن ${activeTab.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold bg-mist text-slate-900 hover:bg-paper-deep transition-colors"
            >
              <WhatsAppIcon size={15} className="text-emerald-700" />
              <span>استفسار واتساب</span>
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}
