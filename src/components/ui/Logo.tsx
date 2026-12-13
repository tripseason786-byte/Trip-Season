/**
 * PLACEHOLDER LOGO: a simple wordmark with a mountain-and-lake mark.
 * Replace the <svg> with the official Trip Season logo file when available.
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" className="shrink-0">
        <rect width="40" height="40" rx="6" fill={light ? "#ffffff" : "#0b1f3a"} />
        <path d="M6 27 15.5 13l5 7 3.5-4.5L34 27H6Z" fill={light ? "#0b1f3a" : "#ffffff"} />
        <path d="M15.5 13 13 16.8l2.5-1.3 2.2 1.4L15.5 13Z" fill={light ? "#ffffff" : "#a9cbe6"} />
        <path d="M8 31h24" stroke="#3d8462" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.05rem] font-extrabold tracking-[0.14em] ${light ? "text-white" : "text-navy-900"}`}
        >
          TRIP SEASON
        </span>
        <span className={`mt-1 text-[0.62rem] font-medium tracking-[0.28em] uppercase ${light ? "text-white/70" : "text-pine-600"}`}>
          Kashmir Travels
        </span>
      </span>
    </span>
  );
}
