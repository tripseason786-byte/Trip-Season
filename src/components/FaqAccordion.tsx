"use client";

import { useId, useState } from "react";
import { m } from "framer-motion";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";

/**
 * Accessible accordion (WAI-ARIA disclosure pattern). Answers stay in the DOM
 * when collapsed so search engines and in-page search can still read them.
 */
export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-q-${i}`;
        const panelId = `${uid}-a-${i}`;
        return (
          <div
            key={f.question}
            className={`rounded-xl bg-white ring-1 transition-all duration-500 ${
              isOpen ? "shadow-[0_18px_40px_-24px_rgba(11,31,58,0.35)] ring-brand-600/30" : "ring-navy-900/[0.07] hover:ring-navy-900/20"
            }`}
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-4 px-5 py-4 text-left md:px-6"
              >
                <span
                  aria-hidden
                  className={`font-display text-sm font-bold tabular-nums transition-colors ${isOpen ? "text-brand-600" : "text-navy-900/30"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`flex-1 font-display text-[1rem] font-semibold transition-colors md:text-[1.05rem] ${isOpen ? "text-navy-900" : "text-charcoal group-hover:text-navy-900"}`}>
                  {f.question}
                </span>
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-500 ease-out-soft ${
                    isOpen ? "rotate-45 bg-brand-600 text-white" : "bg-ivory text-navy-900 group-hover:bg-navy-900 group-hover:text-white"
                  }`}
                  aria-hidden
                >
                  <Plus size={16} />
                </span>
              </button>
            </h3>
            <m.div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="border-t border-navy-900/[0.06] px-5 pt-4 pb-5 text-[0.92rem] leading-relaxed text-slate-ink md:pr-16 md:pl-[3.75rem]">{f.answer}</p>
            </m.div>
          </div>
        );
      })}
    </div>
  );
}
