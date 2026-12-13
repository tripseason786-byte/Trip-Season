"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Horizontal, swipeable row of travel-guide cards with arrow buttons and a
 * progress bar. Uses native scroll-snap, so it also works with touch and
 * trackpads; all content stays in the HTML for search engines.
 */
export function GuideCarousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn =
    "flex size-11 items-center justify-center rounded-full border border-navy-900/15 bg-white text-navy-900 shadow-sm transition-all duration-300 hover:border-navy-900 hover:bg-navy-900 hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        onScroll={update}
        className="scrollbar-none -mx-5 flex items-start snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pt-1 pb-6"
      >
        {Children.map(children, (child) => (
          <li className="w-[86%] shrink-0 snap-start sm:w-[24rem]">{child}</li>
        ))}
      </ul>

      <div className="mt-2 flex items-center gap-5">
        <div className="flex gap-2.5">
          <button type="button" onClick={() => scroll(-1)} disabled={atStart} aria-label="Previous guide topics" className={btn}>
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button type="button" onClick={() => scroll(1)} disabled={atEnd} aria-label="Next guide topics" className={btn}>
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
        <div aria-hidden className="relative h-1 max-w-xs flex-1 overflow-hidden rounded-full bg-navy-900/10">
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-brand-600 transition-[width] duration-300"
            style={{ width: `${Math.max(12, progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
