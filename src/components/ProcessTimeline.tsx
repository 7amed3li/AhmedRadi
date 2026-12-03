"use client";

import React, { useRef } from "react";
import { arNum } from "@/lib/utils";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import type { ProcessStep } from "@/data/servicesData";
import { EASE, useArmHidden } from "@/components/anim";

/** One timeline step. Visible by default (SSR included); the slide-in
 *  is armed client-side only while the step is off-screen, and never
 *  under reduced motion. */
function TimelineStep({ step, i }: { step: ProcessStep; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const hidden = useArmHidden(ref);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  const show = !hidden || inView;
  return (
    <motion.li
      ref={ref}
      className="relative flex gap-6 pb-7 last:pb-1"
      initial={false}
      animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }}
      transition={{ duration: 0.65, delay: show ? i * 0.05 : 0, ease: EASE }}
    >
      <span className="tnum relative z-10 w-14 h-14 shrink-0 bg-paper border-2 border-ink-900 flex items-center justify-center text-lg font-bold text-brass-700">
        {arNum(step.stepNumber.toString().padStart(2, "0"))}
      </span>
      <div className="pt-1.5">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-bold text-ink-900 text-[15px]">{step.title}</h3>
          {actorChip(step.actor)}
        </div>
        <p className="text-[0.95rem] text-slate-600 leading-[1.9] mt-1.5 max-w-2xl">
          {step.description}
        </p>
      </div>
    </motion.li>
  );
}

function actorChip(actor: string) {
  return (
    <span
      className={`inline-block text-[11px] font-semibold px-2.5 py-1 border ${
        actor === "المكتب الهندسي"
          ? "bg-ink-900 text-white border-ink-900"
          : "bg-paper text-slate-700 border-line-strong"
      }`}
    >
      {actor}
    </span>
  );
}

/**
 * The process steps, two presentations of the same content:
 * an animated vertical timeline on md+ screens (a brass progress line
 * draws itself as you scroll, steps slide in one by one), and the
 * document table on small screens.
 */
export default function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 78%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <>
      {/* Timeline (md and up) */}
      <div className="hidden md:block">
        <ol ref={listRef} className="relative">
          <span className="absolute right-[27px] top-3 bottom-3 w-[2px] bg-line" aria-hidden="true" />
          <motion.span
            className="absolute right-[27px] top-3 bottom-3 w-[2px] bg-brass-600 origin-top"
            style={{ scaleY: reduce ? 1 : progress }}
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <TimelineStep key={step.stepNumber} step={step} i={i} />
          ))}
        </ol>
      </div>

      {/* Table (small screens): same steps, document presentation.
          No minimum width: every cell wraps inside the phone's width. */}
      <div className="font-data md:hidden border border-line-strong bg-white">
        <table className="w-full text-sm table-fixed">
          <thead>
            <tr className="bg-ink-900 text-white text-right">
              <th className="px-3 py-3 font-bold w-14">المرحلة</th>
              <th className="px-3 py-3 font-bold">الخطوة والشرح</th>
              <th className="px-3 py-3 font-bold w-[6.2rem]">المسؤول</th>
            </tr>
          </thead>
          <tbody>
            {steps.map((step) => (
              <tr key={step.stepNumber} id={`step-${step.stepNumber}`} className="border-t border-line align-top">
                <td className="px-3 py-4">
                  <span className="tnum text-xl font-bold text-brass-600">
                    {arNum(step.stepNumber.toString().padStart(2, "0"))}
                  </span>
                </td>
                <td className="px-3 py-4">
                  <span className="font-bold text-ink-900 block">{step.title}</span>
                  <span className="text-slate-600 leading-[1.9] block mt-1">{step.description}</span>
                </td>
                <td className="px-3 py-4">{actorChip(step.actor)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
