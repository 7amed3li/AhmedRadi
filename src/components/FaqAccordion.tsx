import React from "react";
import { arNum } from "@/lib/utils";
import { ChevronDownIcon } from "@/components/Icons";

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, idx) => {
        return (
          <details
            key={idx}
            name="faq-accordion"
            open={idx === 0}
            className="group border border-line bg-white transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none open:border-brass-500 open:shadow-[0_16px_32px_-24px_rgba(10,17,32,0.35)] hover:border-line-strong"
          >
            <h3 className="m-0">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 text-start text-[15px] font-bold text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass-600 sm:px-5 [&::-webkit-details-marker]:hidden">
                <span className="flex items-baseline gap-3 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="tnum shrink-0 font-display text-sm text-brass-700"
                  >
                    {arNum((idx + 1).toString().padStart(2, "0"))}
                  </span>
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-slate-500 transition-colors duration-300 motion-reduce:transition-none group-open:border-ink-900 group-open:bg-ink-900 group-open:text-brass-400"
                >
                  <ChevronDownIcon
                    size={16}
                    className="transition-transform duration-300 motion-reduce:transition-none group-open:rotate-180"
                  />
                </span>
              </summary>
            </h3>
            <p className="panel-in px-4 pb-5 ps-[2.75rem] text-sm leading-[1.9] text-slate-600 sm:px-5 sm:ps-[3.25rem]">
              {item.answer}
            </p>
          </details>
        );
      })}
    </div>
  );
}
