import heroImg from "@/assets/hero-living-room.jpg";
import { Star, ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-end md:items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxurious modern living room designed by The Thrifty Designer in Spring Hill, Florida"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent md:hidden" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding max-w-7xl mx-auto w-full pb-20 md:pb-0 pt-32">
        <div className="max-w-2xl">
          {/* Rating badge */}
          <div className="flex items-center gap-2 mb-6 animate-fade-up">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-gold text-gold" />
              ))}
            </div>
            <span className="text-sm font-medium text-warm-beige">
              4.9 on Yelp · Spring Hill, FL
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-semibold text-warm-cream leading-[1.1] mb-6 animate-fade-up animate-delay-100">
            High-End Design,
            <br />
            <span className="italic text-gold">Smart Budget</span>
          </h1>

          <p className="text-lg md:text-xl text-warm-tan leading-relaxed mb-10 max-w-lg animate-fade-up animate-delay-200">
            Luxury interior design for Spring Hill homes and businesses—without the luxury price tag. Beautiful spaces that respect your bottom line.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animate-delay-300">
            {/* PRIMARY CTA — replace href with Calendly link */}
            <a
              href="#contact"
              className="bg-gold text-charcoal px-8 py-4 text-base font-semibold rounded-sm hover:bg-gold-muted transition-colors inline-flex items-center justify-center gap-2"
            >
              Book Free 30-min Consultation
              <ArrowRight size={18} />
            </a>
            <a
              href="#portfolio"
              className="border border-warm-tan/40 text-warm-cream px-8 py-4 text-base font-medium rounded-sm hover:bg-warm-cream/10 transition-colors text-center"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
