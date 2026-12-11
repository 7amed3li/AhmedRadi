"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { FinderService } from "@/components/PropertyFinder";
import type { ChecklistService } from "@/components/ChecklistGenerator";

/* Below-the-fold interactive sections load when the reader
 * approaches them (800px ahead), not with the first paint.
 * The placeholder keeps the section heading in the document and
 * reserves the section's height, so anchors, agents and layout
 * stay stable while the interactive body is on its way. */

const CategoryShowcase = dynamic(() => import("@/components/CategoryShowcase"), {
  ssr: false,
});
const HorizontalGallery = dynamic(
  () => import("@/components/HorizontalGallery"),
  { ssr: false },
);
const PropertyFinder = dynamic(() => import("@/components/PropertyFinder"), {
  ssr: false,
});
const ChecklistGenerator = dynamic(
  () => import("@/components/ChecklistGenerator"),
  { ssr: false },
);
const ServiceShowcase = dynamic(() => import("@/components/ServiceShowcase"), {
  ssr: false,
});
const InquiryForm = dynamic(() => import("@/components/InquiryForm"), {
  ssr: false,
});

type Props =
  | { name: "category"; heading: string }
  | {
      name: "gallery";
      items: { photo: { src: string; alt: string }; label: string; tall?: boolean }[];
    }
  | { name: "finder"; heading: string; services: FinderService[] }
  | { name: "checklist"; heading: string; services: ChecklistService[] }
  | { name: "showcase"; heading: string }
  | {
      name: "inquiry";
      heading: string;
      services: { slug: string; title: string }[];
      defaultServiceSlug?: string;
    };

const MIN_HEIGHT: Record<Props["name"], string> = {
  category: "min-h-[560px]",
  gallery: "",
  finder: "min-h-[720px]",
  checklist: "min-h-[560px]",
  showcase: "min-h-[640px]",
  inquiry: "min-h-[560px]",
};

export default function LazySection(props: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (props.name === "gallery") {
    return (
      <div ref={ref} className="relative hidden lg:block" style={{ height: near ? undefined : "320vh" }}>
        {near ? <HorizontalGallery items={props.items} /> : null}
      </div>
    );
  }

  return (
    <div ref={ref} className={near ? undefined : MIN_HEIGHT[props.name]}>
      {near ? (
        props.name === "category" ? (
          <CategoryShowcase />
        ) : props.name === "finder" ? (
          <PropertyFinder services={props.services} />
        ) : props.name === "checklist" ? (
          <ChecklistGenerator services={props.services} />
        ) : props.name === "showcase" ? (
          <ServiceShowcase />
        ) : (
          <InquiryForm
            services={props.services}
            defaultServiceSlug={props.defaultServiceSlug}
          />
        )
      ) : (
        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900">
          {props.heading}
        </h2>
      )}
    </div>
  );
}
