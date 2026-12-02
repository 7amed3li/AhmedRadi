import React from "react";
import Link from "next/link";
import { getServiceBySlug } from "@/data/servicesData";
import { ArrowLeftIcon, CheckIcon } from "@/components/Icons";

/**
 * Side-by-side comparison of the four licence services, built only by
 * juxtaposing each service's own data: its purpose (shortDescription),
 * its first documents (preliminaryDocs) and its reference authority
 * (officialSource). Nothing is written for the table itself beyond
 * the row labels.
 */

const comparedSlugs = [
  "building-license",
  "modify-building-license",
  "renew-building-license",
  "occupancy-certificate",
];

const rowLabels = ["الغرض من المعاملة", "أبرز المستندات الأولية", "الجهة المرجعية"];

export default function LicenseComparison() {
  const services = comparedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div>
      {/* Desktop / tablet: a true table */}
      <div className="hidden md:block border border-line-strong bg-white overflow-hidden">
        <table className="w-full text-sm table-fixed">
          <thead>
            <tr className="bg-ink-950 text-white text-right align-top">
              <th className="w-[13rem] px-5 py-4 font-bold text-slate-300 text-[12px]">وجه المقارنة</th>
              {services.map((svc) => (
                <th key={svc.slug} className="px-5 py-4 font-extrabold text-[15px] leading-snug border-r border-white/10">
                  {svc.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-line align-top">
              <th className="px-5 py-4 text-right font-bold text-brass-700 text-[12.5px] bg-paper">{rowLabels[0]}</th>
              {services.map((svc) => (
                <td key={svc.slug} className="px-5 py-4 text-slate-600 leading-[1.9] border-r border-line">
                  {svc.shortDescription}
                </td>
              ))}
            </tr>
            <tr className="border-t border-line align-top">
              <th className="px-5 py-4 text-right font-bold text-brass-700 text-[12.5px] bg-paper">{rowLabels[1]}</th>
              {services.map((svc) => (
                <td key={svc.slug} className="px-5 py-4 border-r border-line">
                  <ul className="space-y-2">
                    {svc.preliminaryDocs.slice(0, 3).map((doc, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-600 leading-relaxed">
                        <CheckIcon size={13} className="text-brass-700 shrink-0 mt-1" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr className="border-t border-line align-top">
              <th className="px-5 py-4 text-right font-bold text-brass-700 text-[12.5px] bg-paper">{rowLabels[2]}</th>
              {services.map((svc) => (
                <td key={svc.slug} className="px-5 py-4 text-slate-700 font-semibold leading-relaxed border-r border-line">
                  {svc.officialSource?.name ?? "الجهات البلدية والمنصات الرسمية"}
                </td>
              ))}
            </tr>
            <tr className="border-t border-line">
              <th className="px-5 py-4 bg-paper" aria-hidden="true" />
              {services.map((svc) => (
                <td key={svc.slug} className="px-5 py-4 border-r border-line">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-ink-900 hover:text-brass-700 transition-colors group"
                  >
                    <span>صفحة الخدمة</span>
                    <ArrowLeftIcon size={13} className="text-brass-600 transition-transform group-hover:-translate-x-0.5" />
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile: the same comparison, stacked per service */}
      <div className="md:hidden space-y-5">
        {services.map((svc) => (
          <article key={svc.slug} className="border border-line-strong bg-white">
            <h3 className="bg-ink-950 text-white font-extrabold text-[15px] px-4 py-3.5 leading-snug">
              {svc.title}
            </h3>
            <div className="p-4 space-y-4">
              <div>
                <span className="text-[12px] font-bold text-brass-700 block mb-1">{rowLabels[0]}</span>
                <p className="text-sm text-slate-600 leading-[1.9]">{svc.shortDescription}</p>
              </div>
              <div>
                <span className="text-[12px] font-bold text-brass-700 block mb-1.5">{rowLabels[1]}</span>
                <ul className="space-y-2">
                  {svc.preliminaryDocs.slice(0, 3).map((doc, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed">
                      <CheckIcon size={13} className="text-brass-700 shrink-0 mt-1" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-[12px] font-bold text-brass-700 block mb-1">{rowLabels[2]}</span>
                <p className="text-sm text-slate-700 font-semibold">
                  {svc.officialSource?.name ?? "الجهات البلدية والمنصات الرسمية"}
                </p>
              </div>
              <Link
                href={`/services/${svc.slug}`}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-ink-900 group"
              >
                <span>صفحة الخدمة</span>
                <ArrowLeftIcon size={13} className="text-brass-600" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
