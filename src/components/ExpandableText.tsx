"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Shows text up to a fixed height with a soft fade and a "Read more" toggle.
 * The full text is always in the HTML, so search engines can read all of it.
 */
export function ExpandableText({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setOverflows(el.scrollHeight > el.clientHeight + 2);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const clipped = !open && overflows;

  return (
    <div>
      <div
        id={id}
        ref={ref}
        className={`relative overflow-hidden ${open ? "" : "h-[9.5rem]"} ${className}`}
        style={clipped ? { maskImage: "linear-gradient(to bottom, black 65%, transparent)" } : undefined}
      >
        {children}
      </div>
      {overflows || open ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="mt-3 inline-flex items-center gap-1 text-[0.85rem] font-semibold text-brand-600 hover:text-brand-700"
        >
          {open ? "Show less" : "Read more"}
          <ChevronDown size={15} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
