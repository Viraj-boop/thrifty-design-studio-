import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Jennifer K.",
    rating: 5,
    text: "Absolutely blown away by what they accomplished on our budget. Our living room looks like it came straight out of Architectural Digest. Best decision we ever made!",
    project: "Full Home Design",
    date: "March 2026",
  },
  {
    name: "Robert & Amy S.",
    rating: 5,
    text: "We were skeptical about 'affordable luxury' but The Thrifty Designer delivered beyond our wildest expectations. They found deals we never would have found on our own.",
    project: "Kitchen Remodel",
    date: "January 2026",
  },
  {
    name: "Michael D.",
    rating: 5,
    text: "Had our rental property staged and it rented for $400 more per month than we expected. The staging investment paid for itself in the first month.",
    project: "Home Staging",
    date: "December 2025",
  },
  {
    name: "Patricia W.",
    rating: 5,
    text: "Third designer we tried and the only one who actually listened to our budget. The result? A bathroom that looks like it cost three times what we paid.",
    project: "Bathroom Renovation",
    date: "November 2025",
  },
  {
    name: "Carlos & Maria L.",
    rating: 4,
    text: "Professional, creative, and genuinely committed to keeping costs down without cutting corners. Our whole house feels like a different home. Highly recommend!",
    project: "Whole Home Design",
    date: "October 2025",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const navigate = (dir: number) => {
    setIsAutoPlaying(false);
    setCurrent((current + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-spacing bg-primary text-primary-foreground">
      <div className="section-padding max-w-4xl mx-auto text-center">
        <p className="text-sm font-semibold tracking-widest uppercase opacity-60 mb-3">Testimonials</p>
        <h2 className="text-3xl md:text-5xl font-display font-semibold mb-16">
          What Our <span className="italic text-gold">Clients Say</span>
        </h2>

        <div className="relative min-h-[280px] flex items-center justify-center">
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-100 transition-opacity"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={32} />
          </button>

          <div className="px-8 md:px-16">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} size={20} className="fill-gold text-gold" />
              ))}
              {[...Array(5 - testimonials[current].rating)].map((_, i) => (
                <Star key={i} size={20} className="text-gold/30" />
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl font-display italic leading-relaxed mb-8">
              "{testimonials[current].text}"
            </blockquote>
            <div>
              <p className="font-semibold text-lg">{testimonials[current].name}</p>
              <p className="text-sm opacity-60">{testimonials[current].project} · {testimonials[current].date}</p>
              <p className="text-xs opacity-40 mt-1">
                {/* REPLACE: Link to actual Yelp review */}
                via Yelp
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-100 transition-opacity"
            aria-label="Next testimonial"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setIsAutoPlaying(false); setCurrent(i); }}
              className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-gold w-6" : "bg-primary-foreground/30"}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
