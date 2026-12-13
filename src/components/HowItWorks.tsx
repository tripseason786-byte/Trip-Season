import { ArrowRight, ChevronRight, ClipboardList, FileText, Handshake, Mountain } from "lucide-react";
import { Reveal } from "./ui/Motion";
import { SectionHeading } from "./ui/SectionHeading";

const steps = [
  {
    icon: ClipboardList,
    title: "Share Your Requirements",
    text: "Tell us your dates, number of travellers, budget and the places you'd like to see, by form, call or WhatsApp.",
  },
  {
    icon: FileText,
    title: "Get Your Custom Itinerary",
    text: "We send a day-by-day plan with hotels, transport and a clear price, and refine it until it feels right.",
  },
  {
    icon: Handshake,
    title: "Confirm Your Package",
    text: "Happy with the plan? Confirm with an advance payment and we take care of every booking.",
  },
  {
    icon: Mountain,
    title: "Enjoy Your Kashmir Holiday",
    text: "Arrive in Srinagar, meet your driver and enjoy the trip, with our team a call away throughout.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-sky-100/60 py-12 md:py-16">
      <div className="container-page">
        <SectionHeading
          id="how-title"
          index="04"
          eyebrow="How It Works"
          title="Plan Your Kashmir Holiday in 4 Easy Steps"
          description="From first message to final day, planning with us is simple and personal."
          action={
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Start Planning
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </a>
          }
        />

        <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => {
            const last = i === steps.length - 1;
            return (
              <Reveal as="li" key={title} delay={i * 0.1} className="relative">
                <article
                  className={`group relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 ${
                    last
                      ? "bg-navy-900 text-white shadow-[0_24px_50px_-24px_rgba(11,31,58,0.6)]"
                      : "bg-white shadow-[0_1px_2px_rgba(11,31,58,0.04),0_14px_36px_-20px_rgba(11,31,58,0.22)] ring-1 ring-navy-900/[0.06] hover:shadow-[0_2px_4px_rgba(11,31,58,0.05),0_26px_50px_-24px_rgba(11,31,58,0.3)]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute -top-3 right-3 font-display text-[5.5rem] leading-none font-extrabold tabular-nums ${
                      last ? "text-white/[0.07]" : "text-navy-900/[0.05]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`relative flex size-12 items-center justify-center rounded-xl transition-colors duration-300 ${
                      last ? "bg-brand-500 text-white" : "bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white"
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.7} aria-hidden />
                  </span>

                  <p className={`relative mt-6 text-[0.68rem] font-semibold tracking-[0.18em] uppercase ${last ? "text-sky-300" : "text-brand-600"}`}>
                    Step {i + 1}
                  </p>
                  <h3 className={`relative mt-1.5 text-[1.08rem] leading-snug font-bold ${last ? "text-white" : "text-navy-900"}`}>{title}</h3>
                  <p className={`relative mt-2.5 text-[0.9rem] leading-relaxed ${last ? "text-white/75" : "text-slate-ink"}`}>{text}</p>
                </article>

                {!last ? (
                  <span
                    aria-hidden
                    className="absolute top-12 -right-[1.1rem] z-10 hidden size-8 items-center justify-center rounded-full bg-white text-brand-600 shadow-md ring-1 ring-navy-900/10 lg:flex"
                  >
                    <ChevronRight size={16} />
                  </span>
                ) : null}
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
