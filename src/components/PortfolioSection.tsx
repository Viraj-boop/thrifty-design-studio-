import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import kitchenImg from "@/assets/portfolio-kitchen.jpg";
import bedroomImg from "@/assets/portfolio-bedroom.jpg";
import bathroomImg from "@/assets/portfolio-bathroom.jpg";
import stagingImg from "@/assets/portfolio-staging.jpg";
import officeImg from "@/assets/portfolio-office.jpg";
import commercialImg from "@/assets/portfolio-commercial.jpg";
import outdoorImg from "@/assets/portfolio-outdoor.jpg";
import diningImg from "@/assets/portfolio-dining.jpg";

const projects = [
  { src: kitchenImg, title: "Modern Kitchen Renovation", category: "Remodel", alt: "Modern kitchen with marble countertops and warm wood cabinets in Spring Hill FL" },
  { src: bedroomImg, title: "Serene Primary Suite", category: "Full-Service", alt: "Elegant neutral bedroom design" },
  { src: bathroomImg, title: "Spa-Inspired Bathroom", category: "Remodel", alt: "Natural stone bathroom with freestanding tub" },
  { src: stagingImg, title: "Sold in 6 Days", category: "Staging", alt: "Professionally staged open concept living room" },
  { src: officeImg, title: "Home Office Oasis", category: "Full-Service", alt: "Sage green home office with natural wood" },
  { src: commercialImg, title: "Boutique Retail Design", category: "Commercial", alt: "Modern boutique retail interior design" },
  { src: outdoorImg, title: "Florida Outdoor Living", category: "Full-Service", alt: "Covered patio with tropical landscaping" },
  { src: diningImg, title: "Farmhouse Dining Room", category: "Full-Service", alt: "Modern farmhouse dining room with chandelier" },
];

const PortfolioSection = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const navigate = (dir: number) => {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + projects.length) % projects.length);
  };

  return (
    <section id="portfolio" className="section-spacing bg-secondary/50">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-sage-light mb-3">Portfolio</p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">
            Featured <span className="italic text-sage">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Real results for Spring Hill homeowners and businesses. Click any image for a closer look.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {projects.map((p, i) => (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              className={`group relative overflow-hidden rounded-sm cursor-pointer ${
                i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300 flex items-end p-4">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold">{p.category}</span>
                  <h3 className="text-warm-cream font-display text-lg font-semibold">{p.title}</h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center animate-fade-in" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-warm-cream hover:text-gold transition-colors" aria-label="Close">
            <X size={32} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); navigate(-1); }} className="absolute left-4 md:left-8 text-warm-cream hover:text-gold transition-colors" aria-label="Previous">
            <ChevronLeft size={40} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); navigate(1); }} className="absolute right-4 md:right-8 text-warm-cream hover:text-gold transition-colors" aria-label="Next">
            <ChevronRight size={40} />
          </button>
          <div className="max-w-5xl max-h-[85vh] px-4" onClick={(e) => e.stopPropagation()}>
            <img src={projects[lightbox].src} alt={projects[lightbox].alt} className="max-w-full max-h-[80vh] object-contain rounded-sm" />
            <div className="text-center mt-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold">{projects[lightbox].category}</span>
              <h3 className="text-warm-cream font-display text-xl font-semibold">{projects[lightbox].title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
