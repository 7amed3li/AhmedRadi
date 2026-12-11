"use client";

import React, { useId, useRef, useState } from "react";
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
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const onKeyDown = (event: React.KeyboardEvent, idx: number) => {
    let next: number | null = null;
    if (event.key === "ArrowDown") next = (idx + 1) % items.length;
    else if (event.key === "ArrowUp")
      next = (idx - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    if (next !== null) {
      event.preventDefault();
      buttonRefs.current[next]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${baseId}-faq-button-${idx}`;
        const panelId = `${baseId}-faq-panel-${idx}`;
        return (
          <div
            key={idx}
            className={`border bg-white transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none ${
              isOpen
                ? "border-brass-500 shadow-[0_16px_32px_-24px_rgba(10,17,32,0.35)]"
                : "border-line hover:border-line-strong"
            }`}
          >
            <h3 className="m-0">
              <button
                ref={(el) => {
                  buttonRefs.current[idx] = el;
                }}
                id={buttonId}
                type="button"
                onClick={() => toggle(idx)}
                onKeyDown={(event) => onKeyDown(event, idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-start text-[15px] font-bold text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brass-600 sm:px-5"
              >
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
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 motion-reduce:transition-none ${
                    isOpen
                      ? "border-ink-900 bg-ink-900 text-brass-400"
                      : "border-line bg-paper text-slate-500"
                  }`}
                >
                  <ChevronDownIcon
                    size={16}
                    className={`transition-transform duration-300 motion-reduce:transition-none ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                isOpen
                  ? "visible grid-rows-[1fr] opacity-100"
                  : "invisible grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="px-4 pb-5 ps-[2.75rem] text-sm leading-[1.9] text-slate-600 sm:px-5 sm:ps-[3.25rem]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
