"use client";

import React, { useEffect, useRef, useState } from "react";
import { arNum } from "@/lib/utils";
import type { ProcessStep } from "@/data/servicesData";
import { useArmHidden } from "@/components/anim";

/** One timeline step. Visible by default (SSR included); the slide-in
 *  is armed client-side only while the step is off-screen, and never
 *  under reduced motion. */
function TimelineStep({ step, i }: { step: ProcessStep; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const hidden = useArmHidden(ref);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "-70px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const show = !hidden || inView;
  return (
    <li
      ref={ref}
      className="relative flex gap-6 pb-7 last:pb-1"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "none" : "translateX(32px)",
        transition: `opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${show ? i * 0.05 : 0}s, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${show ? i * 0.05 : 0}s`,
      }}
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
    </li>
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
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const list = listRef.current;
    const line = lineRef.current;
    if (!list || !line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      line.style.transform = "scaleY(1)";
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = list.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.78;
      const end = vh * 0.55 - rect.height;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      line.style.transform = `scaleY(${p.toFixed(3)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Timeline (md and up) */}
      <div className="hidden md:block">
        <ol ref={listRef} className="relative">
          <span className="absolute right-[27px] top-3 bottom-3 w-[2px] bg-line" aria-hidden="true" />
          <span
            ref={lineRef}
            className="absolute right-[27px] top-3 bottom-3 w-[2px] bg-brass-600 origin-top"
            style={{ transform: "scaleY(0)" }}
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
