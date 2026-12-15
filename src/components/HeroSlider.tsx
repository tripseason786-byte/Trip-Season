"use client";

import Image, { getImageProps } from "next/image";
import { useCallback, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { heroSlides as slides, type HeroSlide } from "@/data/heroSlides";
import { reviewCountLabel, site } from "@/data/site";
import { EnquireLink } from "./EnquireLink";
import { GoogleIcon, StarRow } from "./ui/icons";

const AUTOPLAY_MS = 7000;
const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Font size that keeps a headline to two lines at most: find the most even
 * two-line split by words, then size the text so its longer line fits the
 * column (uses container units from the @container text column).
 */
function headlineSize(text: string) {
  const words = text.split(" ");
  let longest = text.length;
  for (let i = 1; i < words.length; i++) {
    const line = Math.max(words.slice(0, i).join(" ").length, words.slice(i).join(" ").length);
    longest = Math.min(longest, line);
  }
  return `min(3.75rem, ${(100 / (longest * 0.62)).toFixed(2)}cqw)`;
}
const { rating } = site.googleRating;
const reviewsLabel = reviewCountLabel();

/**
 * Full-screen destination slider: the active place fills the background with its
 * name set large on the left, and the places that come next sit as cards on the right.
 */
export function HeroSlider() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);
  const next = useCallback(() => go(active + 1), [go, active]);
  const prev = useCallback(() => go(active - 1), [go, active]);

  const slide = slides[active];
  // The places that follow the active one, in order.
  const upcoming = Array.from({ length: count - 1 }, (_, k) => (active + 1 + k) % count);
  const autoplay = !reduce;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Kashmir destinations"
      data-enquire={`${slides[active].name} trip`}
      className="relative isolate cursor-pointer min-h-[calc(100svh-4.5rem)] overflow-hidden bg-navy-950 lg:h-[100svh] lg:min-h-[640px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
    >
      {/* Background photographs: all stacked, the active one fades in with a slow zoom */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          aria-hidden={i !== active}
          className={`absolute inset-0 -z-10 transition-opacity duration-[1200ms] ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          <SlideBackground
            slide={s}
            first={i === 0}
            current={i === active}
            className={`object-cover transition-transform duration-[8000ms] ease-out ${i === active && !reduce ? "scale-[1.06]" : "scale-100"}`}
          />
        </div>
      ))}
      {/* Readability scrims */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/85 via-navy-950/40 to-navy-950/0" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-gradient-to-t from-navy-950/90 via-navy-950/50 to-transparent lg:h-1/2 lg:from-navy-950/80 lg:via-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-navy-950/60 to-transparent" />

      {/* Left rail: one dot per place, and the slide number */}
      <div className="absolute top-1/2 left-5 z-20 hidden -translate-y-1/2 flex-col items-center xl:left-8 lg:flex">
        <span aria-hidden className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-white/0 via-white/30 to-white/0" />
        <ul className="relative flex flex-col items-center gap-5 py-8">
          {slides.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${s.name}`}
                aria-current={i === active}
                className="group flex size-6 items-center justify-center"
              >
                <span
                  className={`rounded-full transition-all duration-500 ${
                    i === active ? "size-3.5 bg-white ring-4 ring-white/25" : "size-2 bg-white/50 group-hover:bg-white"
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page relative grid min-h-[calc(100svh-4.5rem)] grid-rows-[1fr_auto] lg:h-full lg:min-h-0 gap-8 pt-24 pb-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-1 lg:items-center lg:gap-12 lg:pt-24 lg:pb-16 lg:pl-14 xl:pl-8">
        {/* Text */}
        <div className="@container relative z-10 flex min-w-0 flex-col justify-end lg:justify-center">
          <h1 id="hero-title" className="mb-4 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-sky-300 uppercase">
            <span aria-hidden className="h-px w-10 bg-sky-300/70" />
            Kashmir Tour Packages by Trip Season
          </h1>

          <div aria-live={paused || !autoplay ? "polite" : "off"} aria-atomic>
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={slide.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease }}
              >
                <p
                  className="font-display leading-[1.05] font-extrabold tracking-tight text-balance text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.35)]"
                  style={{ fontSize: headlineSize(slide.keyword) }}
                >
                  {slide.keyword}
                </p>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[0.78rem] font-medium tracking-wide text-white/90 backdrop-blur-md">
                  <MapPin size={14} className="text-sky-300" aria-hidden />
                  {slide.name} · {slide.tagline}
                </p>
                <p className="mt-4 line-clamp-3 max-w-md text-[0.92rem] leading-relaxed text-pretty text-white/85 sm:line-clamp-none sm:text-base">
                  {slide.description}
                </p>
              </m.div>
            </AnimatePresence>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center">
            <a
              href={slide.href}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 font-semibold sm:h-13 sm:gap-6 sm:pr-5 sm:pl-7 text-white shadow-[0_14px_34px_-14px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-500"
            >
              Explore
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </a>
            <EnquireLink className="inline-flex h-12 items-center justify-center rounded-full border border-white/35 px-5 font-semibold sm:h-13 sm:px-6 text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white/10">
              Get Free Quote
            </EnquireLink>
          </div>

          {/* Phones and tablets: next places as small tiles, then rating + progress */}
          <div className="mt-7 lg:hidden">
            <ul className="grid grid-cols-3 gap-2.5">
              {upcoming.slice(0, 3).map((i) => {
                const s = slides[i];
                return (
                  <li key={s.id}>
                    <EnquireLink
                      packageName={`${s.name} trip`}
                      note={`Clicked the ${s.name} card on the homepage`}
                      ariaLabel={`Plan a ${s.name} trip: get a free quote`}
                      className="relative block h-24 w-full overflow-hidden rounded-xl text-left ring-1 ring-white/25 sm:h-28"
                    >
                      <Image src={(s.cardImage ?? s.image).src} alt="" fill sizes="33vw" quality={70} className="object-cover" />
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                      <span className="absolute inset-x-2 bottom-1.5 truncate font-display text-[0.78rem] font-bold text-white">{s.name}</span>
                    </EnquireLink>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex items-center gap-3">
              <a
                href={site.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Rated ${rating.toFixed(1)} out of 5 from ${reviewsLabel} Google reviews. Opens Google Maps.`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/10 py-1 pr-3 pl-1 ring-1 ring-white/20 backdrop-blur-md"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-white">
                  <GoogleIcon size={15} />
                </span>
                <span className="text-[0.75rem] font-semibold text-white">
                  {rating.toFixed(1)} <span className="text-amber-300">★</span> <span className="font-normal text-white/75">{reviewsLabel} reviews</span>
                </span>
              </a>
              <div aria-hidden className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-white/25">
                {autoplay ? (
                  <span
                    key={active}
                    onAnimationEnd={next}
                    className="absolute inset-0 origin-left bg-white"
                    style={{ animation: `hero-progress ${AUTOPLAY_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                  />
                ) : (
                  <span className="absolute inset-0 origin-left bg-white" style={{ transform: `scaleX(${(active + 1) / count})` }} />
                )}
              </div>
              <span aria-hidden className="font-display text-sm font-bold text-white tabular-nums">
                {pad(active + 1)}
                <span className="font-medium text-white/55">/{pad(count)}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Upcoming places as cards; the row runs off the right edge of the screen */}
        <div className="relative hidden lg:block">
          {/* On large screens it sits in the gap above the shorter cards, level with the first card */}
          <div className="mb-6 flex pr-5 lg:absolute lg:top-0 lg:right-0 lg:z-10 lg:mb-0 lg:pr-0">
            {/* Google rating: links to the public listing so anyone can check it */}
            <a
              href={site.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Rated ${rating.toFixed(1)} out of 5 from ${reviewsLabel} Google reviews. Opens Google Maps.`}
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-white/10 py-2 pr-5 pl-2 ring-1 ring-white/20 backdrop-blur-md transition-colors duration-300 hover:bg-white/15 hover:ring-white/40"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
                <GoogleIcon size={20} />
              </span>
              <span className="leading-tight">
                <span className="flex items-center gap-2 text-[0.95rem] font-bold text-white">
                  {rating.toFixed(1)}
                  <StarRow rating={rating} size={14} />
                </span>
                <span className="text-[0.78rem] text-white/75 underline-offset-2 group-hover:underline">
                  <strong className="font-semibold text-white">{reviewsLabel}</strong> Google reviews
                </span>
              </span>
            </a>
          </div>
          <ul className="flex snap-x snap-mandatory items-end gap-4 overflow-x-auto pb-2 [scrollbar-width:none] lg:w-max lg:snap-none lg:gap-5 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
            {upcoming.map((i, pos) => {
              const s = slides[i];
              const lead = pos === 0;
              return (
                <m.li
                  key={s.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.08 * pos, ease }}
                  className="shrink-0 snap-start"
                >
                  <EnquireLink
                    packageName={`${s.name} trip`}
                    note={`Clicked the ${s.name} card on the homepage`}
                    ariaLabel={`Plan a ${s.name} trip: get a free quote`}
                    className="group block text-left"
                  >
                    <span className="mb-3 block px-1">
                      <span className="block font-display text-[0.95rem] font-bold text-white lg:text-base">{s.name}</span>
                      <span className="mt-0.5 block text-[0.72rem] tracking-wide text-white/65">{s.tagline}</span>
                    </span>
                    <span
                      className={`relative block overflow-hidden rounded-2xl bg-white/10 p-1.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/25 backdrop-blur-md transition-all duration-500 group-hover:-translate-y-2 group-hover:ring-white/60 ${
                        lead
                          ? "h-60 w-44 sm:h-72 sm:w-52 lg:h-[min(23rem,50svh)] lg:w-64"
                          : "h-52 w-40 sm:h-60 sm:w-44 lg:h-[min(19rem,41svh)] lg:w-52"
                      }`}
                    >
                      <span className="relative block size-full overflow-hidden rounded-xl">
                        <Image
                          src={(s.cardImage ?? s.image).src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 260px, 210px"
                          quality={75}
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent" />
                        <span aria-hidden className="absolute bottom-3 left-3.5 font-display text-sm font-bold text-white/90 tabular-nums">
                          {pad(i + 1)}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-md transition-colors duration-300 group-hover:bg-white"
                      >
                        <ArrowUpRight size={17} />
                      </span>
                    </span>
                  </EnquireLink>
                </m.li>
              );
            })}
          </ul>

          {/* Arrows + progress */}
          <div className="mt-7 flex items-center gap-5 pr-5 lg:pr-0">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous destination"
                className="flex size-11 items-center justify-center rounded-full border border-white/35 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-navy-900"
              >
                <ChevronLeft size={20} aria-hidden />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next destination"
                className="flex size-11 items-center justify-center rounded-full border border-white/35 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-navy-900"
              >
                <ChevronRight size={20} aria-hidden />
              </button>
            </div>
            <div aria-hidden className="relative h-px max-w-56 flex-1 bg-white/25">
              {autoplay ? (
                <span
                  key={active}
                  onAnimationEnd={next}
                  className="absolute inset-0 origin-left bg-white"
                  style={{
                    animation: `hero-progress ${AUTOPLAY_MS}ms linear forwards`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                />
              ) : (
                <span className="absolute inset-0 origin-left bg-white" style={{ transform: `scaleX(${(active + 1) / count})` }} />
              )}
            </div>
            <p aria-hidden className="font-display text-white tabular-nums">
              <span className="text-2xl font-bold">{pad(active + 1)}</span>
              <span className="ml-1 text-sm text-white/55">/ {pad(count)}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * A slide's full-screen photo. When the slide has a portrait version, phones get
 * that one and wider screens get the landscape one (art direction via <picture>).
 */
function SlideBackground({ slide, first, current, className }: { slide: HeroSlide; first: boolean; current: boolean; className: string }) {
  const loading = first ? "eager" : "lazy";
  const fetchPriority = first ? "high" : "low";

  if (!slide.mobileImage) {
    return (
      <Image
        src={slide.image.src}
        alt={current ? slide.image.alt : ""}
        fill
        preload={first}
        loading={loading}
        fetchPriority={fetchPriority}
        quality={75}
        sizes="100vw"
        className={className}
      />
    );
  }

  const common = { fill: true, sizes: "100vw", quality: 75, loading, fetchPriority } as const;
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: slide.image.src, alt: "" });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: slide.mobileImage.src, alt: current ? slide.mobileImage.alt : "" });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} />
      <source srcSet={mobile} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...rest} className={className} />
    </picture>
  );
}
