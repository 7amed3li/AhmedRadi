"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllServices } from "@/data/servicesData";
import { generalFaqs } from "@/data/siteContent";
import { SearchIcon, CloseIcon, ArrowLeftIcon } from "@/components/Icons";

interface SearchEntry {
  type: "خدمة" | "سؤال شائع" | "قسم";
  title: string;
  snippet: string;
  href: string;
}

const pageEntries: SearchEntry[] = [
  { type: "قسم", title: "الرئيسية", snippet: "مكتب أحمد راضي للاستشارات الهندسية والمساحية", href: "/" },
  { type: "قسم", title: "دليل الخدمات", snippet: "الخدمات الهندسية والمساحية في السعودية", href: "/services" },
  { type: "قسم", title: "حدد حالة عقارك", snippet: "مساعد توجيه المعاملة الهندسية", href: "/#property-finder" },
  { type: "قسم", title: "قائمة تجهيز مستندات المعاملة", snippet: "أداة تجهيز المستندات الأولية المطلوبة لأي خدمة", href: "/#checklist" },
  { type: "قسم", title: "آلية العمل", snippet: "مسار إنجاز المعاملة من الصك إلى الاعتماد", href: "/#process" },
  { type: "قسم", title: "المعايير المهنية", snippet: "النزاهة الفنية والشفافية مع العميل", href: "/#trust" },
  { type: "قسم", title: "الأسئلة الشائعة", snippet: "إجابات واضحة ومسؤولة حول المعاملات الهندسية", href: "/#faq" },
];

function buildIndex(): SearchEntry[] {
  const services = getAllServices();
  const entries: SearchEntry[] = [...pageEntries];
  for (const svc of services) {
    entries.push({
      type: "خدمة",
      title: svc.title,
      snippet: svc.shortDescription,
      href: `/services/${svc.slug}`,
    });
  }
  for (const faq of generalFaqs) {
    entries.push({ type: "سؤال شائع", title: faq.question, snippet: faq.answer, href: "/#faq" });
  }
  for (const svc of services) {
    for (const faq of svc.faqs ?? []) {
      entries.push({
        type: "سؤال شائع",
        title: faq.question,
        snippet: svc.title,
        href: `/services/${svc.slug}#faq`,
      });
    }
  }
  return entries;
}

const INDEX = buildIndex();

/** Arabic-insensitive matching: hamza/taa/yaa variants and diacritics
 *  all fold to one form, so typing finds the text however it is written. */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

function search(query: string): SearchEntry[] {
  const q = normalize(query);
  if (!q) return INDEX.filter((e) => e.type !== "سؤال شائع").slice(0, 12);
  const tokens = q.split(" ");
  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of INDEX) {
    const title = normalize(entry.title);
    const body = normalize(`${entry.title} ${entry.snippet}`);
    if (!tokens.every((t) => body.includes(t))) continue;
    let score = 0;
    if (title.includes(q)) score += 3;
    if (tokens.every((t) => title.includes(t))) score += 2;
    if (entry.type === "خدمة") score += 0.5;
    scored.push({ entry, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 9)
    .map((s) => s.entry);
}

export default function SiteSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => search(query), [query]);

  useEffect(() => {
    setActive(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [open ]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (entry: SearchEntry) => {
    setOpen(false);
    setQuery("");
    router.push(entry.href);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) go(results[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-idx="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="بحث في الموقع"
        className="tap inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold text-slate-600 hover:text-ink-900 bg-white ring-1 ring-line hover:ring-line-strong transition-colors"
      >
        <SearchIcon size={15} className="text-brass-700" />
        <span className="hidden md:inline">بحث</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] bg-ink-950/60 backdrop-blur-[2px] flex items-start justify-center px-3 sm:px-4 pt-[8vh]"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="بحث في الموقع"
            className="w-full max-w-2xl bg-paper border border-line-strong shadow-[0_40px_80px_-30px_rgba(6,10,19,0.7)] animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b-2 border-ink-900 px-4 sm:px-5 py-4">
              <SearchIcon size={19} className="text-brass-700 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                type="text"
                placeholder="ابحث عن خدمة أو سؤال…"
                aria-label="ابحث عن خدمة أو سؤال"
                className="flex-1 bg-transparent text-base sm:text-lg font-bold text-ink-900 placeholder:text-slate-400 focus:outline-none min-w-0"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="إغلاق البحث"
                className="tap p-1.5 text-slate-500 hover:text-ink-900"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            {results.length > 0 ? (
              <ul ref={listRef} role="listbox" aria-label="نتائج البحث" className="max-h-[55vh] overflow-y-auto py-2">
                {results.map((entry, i) => (
                  <li key={`${entry.href}-${entry.title}`} role="option" aria-selected={i === active} data-idx={i}>
                    <button
                      type="button"
                      onClick={() => go(entry)}
                      onMouseEnter={() => setActive(i)}
                      className={`w-full text-right px-4 sm:px-5 py-3 flex items-start gap-3 transition-colors ${
                        i === active ? "bg-brass-50" : "bg-transparent"
                      }`}
                    >
                      <span
                        className={`shrink-0 mt-0.5 text-[10.5px] font-bold px-2 py-0.5 border ${
                          entry.type === "خدمة"
                            ? "bg-ink-900 text-white border-ink-900"
                            : "text-brass-700 border-brass-600/40 bg-white"
                        }`}
                      >
                        {entry.type}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-bold text-ink-900 text-[15px] leading-snug">
                          {entry.title}
                        </span>
                        <span className="block text-[12.5px] text-slate-500 leading-relaxed mt-0.5 line-clamp-1">
                          {entry.snippet}
                        </span>
                      </span>
                      <ArrowLeftIcon
                        size={14}
                        className={`shrink-0 mt-1.5 transition-opacity ${i === active ? "text-brass-600 opacity-100" : "opacity-0"}`}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-8 text-center text-sm text-slate-500">
                لا توجد نتائج مطابقة لبحثك
              </p>
            )}

            <div className="border-t border-line px-4 sm:px-5 py-2.5 text-[11px] text-slate-400 flex items-center gap-4">
              <span>الأسهم للتنقل</span>
              <span>Enter للفتح</span>
              <span>Esc للإغلاق</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
