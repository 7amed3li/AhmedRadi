"use client";

import React, { useState } from "react";
import { arNum } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PlusIcon } from "@/components/Icons";
import { EASE } from "@/components/anim";

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="border-t border-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="border-b border-line">
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full flex items-center justify-between gap-3 py-4 text-right font-bold text-[15px] text-ink-900 focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="leading-relaxed flex items-baseline gap-3">
                <span className="tnum font-display text-brass-700 text-sm shrink-0">
                  {arNum((idx + 1).toString().padStart(2, "0"))}
                </span>
                {item.question}
              </span>
              <span
                className={`w-8 h-8 border flex items-center justify-center shrink-0 transition-colors duration-300 ${
                  isOpen
                    ? "bg-ink-900 text-brass-400 border-ink-900"
                    : "bg-white text-slate-500 border-line"
                }`}
              >
                <span className={`flex transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                  <PlusIcon size={16} />
                </span>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reduce ? 0.12 : 0.42,
                    ease: EASE,
                  }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-9 text-sm text-slate-600 leading-[1.9]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
