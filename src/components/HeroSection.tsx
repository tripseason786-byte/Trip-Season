import { HeroSlider } from "./HeroSlider";
import { ReviewsMarquee } from "./ReviewsMarquee";

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate">
      <HeroSlider />
      {/* Google rating + sliding genuine reviews below the slider */}
      <div className="relative z-10">
        <ReviewsMarquee />
      </div>
    </section>
  );
}
