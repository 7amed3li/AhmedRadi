import React from "react";
import { arNum } from "@/lib/utils";
import Link from "next/link";
import { ParallaxImg } from "@/components/Parallax";
import type { ServiceItem } from "@/data/servicesData";
import { buildWhatsAppLink } from "@/config/officeConfig";
import { categoryPhoto, serviceLeadPhoto } from "@/data/photos";
import { ArrowLeftIcon, WhatsAppIcon, CheckIcon } from "@/components/Icons";

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const whatsappUrl = buildWhatsAppLink(service.whatsappMessage);
  const photo = serviceLeadPhoto[service.slug] || categoryPhoto[service.category];

  return (
    <article className="group bg-white border border-line-strong flex flex-col justify-between h-full overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-24px_rgba(10,17,32,0.45)]">
      <div>
        <Link prefetch={false}
          href={`/services/${service.slug}`}
          className="block relative aspect-[3/2] overflow-hidden bg-ink-950 focus:outline-none"
        >
          <ParallaxImg
            src={photo.src}
            alt={photo.alt}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="absolute inset-0"
            imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.08]"
          />
          <span className="absolute top-3 right-3 text-[11px] font-semibold text-ink-900 bg-paper/95 px-2 py-0.5">
            {service.categoryName}
          </span>
          {typeof index === "number" && (
            <span className="tnum font-display absolute bottom-2 left-3 text-3xl font-black text-white/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]">
              {arNum((index + 1).toString().padStart(2, "0"))}
            </span>
          )}
        </Link>

        <div className="px-5 pt-5">
          <h3 className="text-lg font-extrabold text-ink-900 mb-2 leading-snug">
            <Link prefetch={false} href={`/services/${service.slug}`} className="focus:outline-none hover:text-brass-700 transition-colors">
              {service.title}
            </Link>
          </h3>

          <p className="text-[13px] text-slate-600 line-clamp-3 leading-[1.9] mb-4">
            {service.shortDescription}
          </p>

          <div className="space-y-2 mb-5 pt-3.5 border-t border-line text-[13px] text-slate-600">
            {service.officeScope.slice(0, 2).map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckIcon size={14} className="shrink-0 mt-1" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="pt-3.5 flex items-center gap-2 border-t border-line">
          <Link prefetch={false}
            href={`/services/${service.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-white bg-ink-900 hover:bg-ink-800 transition-colors group/btn"
          >
            <span>تفاصيل الخدمة</span>
            <ArrowLeftIcon size={13} className="transition-transform group-hover/btn:-translate-x-0.5" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center p-2.5 text-emerald-700 bg-white hover:bg-emerald-50 border border-emerald-700/30 transition-colors"
            title={`استفسار واتساب عن ${service.title}`}
            aria-label={`استفسار واتساب عن ${service.title}`}
          >
            <WhatsAppIcon size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
