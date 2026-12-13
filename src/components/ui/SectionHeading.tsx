import type { ReactNode } from "react";
import { Reveal } from "./Motion";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
  action?: ReactNode;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  id,
  action,
}: Props) {
  const dark = tone === "dark";
  const centered = align === "center";
  return (
    <Reveal
      className={`flex flex-col gap-4 ${centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <div className="max-w-3xl">
        <p
          className={`mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase ${
            centered ? "justify-center" : ""
          } ${dark ? "text-sky-300" : "text-brand-600"}`}
        >
          <span className="tabular-nums">{index}</span>
          <span aria-hidden className={`h-px w-8 ${dark ? "bg-sky-300/60" : "bg-brand-600/50"}`} />
          {eyebrow}
        </p>
        <h2
          id={id}
          className={`text-[1.75rem] leading-[1.15] font-bold text-balance md:text-[2.25rem] ${dark ? "text-white" : "text-navy-900"}`}
        >
          {title}
        </h2>
        {description ? (
          <p className={`mt-3 max-w-2xl text-base leading-relaxed text-pretty md:text-[1.05rem] ${dark ? "text-white/70" : "text-slate-ink"}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </Reveal>
  );
}
