import { ArrowUpRight } from "lucide-react";
import { EnquireLink } from "./EnquireLink";
import { reviewCountLabel, site } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { GoogleIcon, StarRow } from "./ui/icons";

const reviews = testimonials.filter((t) => !t.placeholder);

/** Google-style avatar colours, picked from the reviewer's name so each stays the same. */
const avatarColors = ["#4285F4", "#EA4335", "#FBBC05", "#34A853", "#A142F4", "#24C1E0", "#F06292", "#FF7043"];
const avatarColor = (name: string) => avatarColors[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % avatarColors.length];

function GoogleWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-sans font-semibold tracking-tight ${className}`} aria-label="Google">
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </span>
  );
}

/**
 * Strip under the hero styled like a Google reviews widget: the verifiable
 * rating on the left and an endlessly sliding row of genuine Google reviews.
 * Pure CSS: the list is rendered twice and the track moves by half its width.
 * Hovering pauses it; with "reduce motion" it becomes a normal scroll row.
 */
export function ReviewsMarquee() {
  const { rating } = site.googleRating;
  const reviewsLabel = reviewCountLabel();

  return (
    <div id="reviews" className="scroll-mt-20 border-b border-navy-900/[0.06] bg-white">
      <div className="container-page flex flex-col gap-5 py-6 md:flex-row md:items-center md:gap-8">
        {/* Rating summary: opens the enquiry popup */}
        <EnquireLink
          note="Clicked the Google reviews card"
          ariaLabel={`Rated ${rating.toFixed(1)} out of 5 on Google from ${reviewsLabel} reviews. Get a free quote.`}
          className="flex w-full cursor-pointer transition-shadow hover:shadow-[0_2px_6px_rgba(60,64,67,0.2),0_10px_24px_-8px_rgba(60,64,67,0.25)] shrink-0 flex-col gap-2 rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(60,64,67,0.15),0_4px_12px_-4px_rgba(60,64,67,0.15)] ring-1 ring-black/[0.04] md:w-60"
        >
          <span className="flex items-center justify-between gap-3 md:flex-col md:items-start md:gap-2">
            <span className="flex items-baseline gap-1.5">
              <GoogleWordmark className="text-xl" />
              <span className="text-[0.9rem] font-medium text-[#5f6368]">Reviews</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[1.5rem] leading-none font-bold text-[#202124] md:text-[1.6rem]">{rating.toFixed(1)}</span>
              <StarRow rating={rating} size={16} />
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-[0.8rem] whitespace-nowrap text-[#1a73e8]">
            Based on {reviewsLabel} reviews <ArrowUpRight size={13} aria-hidden />
          </span>
        </EnquireLink>

        {/* Sliding reviews */}
        <section
          aria-label="Recent Google reviews"
          className="group/marquee relative min-w-0 flex-1 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]"
        >
          <div className="flex w-max animate-[reviews-marquee_90s_linear_infinite] group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-4 pr-4">
                {reviews.map((r) => (
                  <li key={r.name} className="w-[18.5rem] shrink-0 sm:w-[21rem]">
                    <figure className="flex h-full flex-col rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(60,64,67,0.15),0_4px_12px_-4px_rgba(60,64,67,0.12)] ring-1 ring-black/[0.04]">
                      <figcaption className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
                          style={{ backgroundColor: avatarColor(r.name) }}
                        >
                          {r.name.charAt(0).toUpperCase()}
                        </span>
                        <span className="min-w-0 flex-1 leading-tight">
                          <span className="block truncate text-[0.88rem] font-semibold text-[#202124]">{r.name}</span>
                          <span className="block truncate text-[0.72rem] text-[#5f6368]">{r.context ?? "Google review"}</span>
                        </span>
                        <GoogleIcon size={18} className="shrink-0" />
                      </figcaption>
                      <blockquote className="mt-3 line-clamp-3 text-[0.84rem] leading-relaxed text-[#3c4043]">
                        <p>{r.text}</p>
                      </blockquote>
                    </figure>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
