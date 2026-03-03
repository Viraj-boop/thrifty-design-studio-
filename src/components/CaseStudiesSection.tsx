import { useState } from "react";
import { TrendingUp, Clock, DollarSign, Home } from "lucide-react";
import kitchenImg from "@/assets/portfolio-kitchen.jpg";
import stagingImg from "@/assets/portfolio-staging.jpg";
import bathroomImg from "@/assets/portfolio-bathroom.jpg";
import commercialImg from "@/assets/portfolio-commercial.jpg";

const caseStudies = [
  {
    title: "Kitchen Remodel — Spring Hill Ranch Home",
    beforeLabel: "Outdated 1990s kitchen with laminate counters",
    afterLabel: "Modern farmhouse kitchen with quartz & custom cabinetry",
    afterImg: kitchenImg,
    budget: "$18,500 (saved $12K vs. competitor quote)",
    outcomes: [
      { icon: TrendingUp, text: "Home value increased by $45,000" },
      { icon: DollarSign, text: "2.4x ROI on renovation investment" },
      { icon: Clock, text: "Completed in 6 weeks" },
    ],
    quote: "They found materials that looked high-end but cost a fraction. Our kitchen looks like it belongs in a magazine.",
    client: "— Sarah M., Spring Hill",
  },
  {
    title: "Home Staging — Woodland Waters Listing",
    beforeLabel: "Cluttered, dark living spaces with personal items",
    afterLabel: "Bright, neutral staged home ready for buyers",
    afterImg: stagingImg,
    budget: "$2,100 staging investment",
    outcomes: [
      { icon: Clock, text: "Sold in 6 days (avg. 45 days in area)" },
      { icon: TrendingUp, text: "Sold $22K over asking price" },
      { icon: Home, text: "3 competing offers received" },
    ],
    quote: "The staging paid for itself 10x over. We couldn't believe how fast it sold.",
    client: "— David & Linda R., Spring Hill",
  },
  {
    title: "Master Bath Renovation — Timber Pines",
    beforeLabel: "Builder-grade bath with fiberglass tub/shower",
    afterLabel: "Spa-inspired retreat with soaking tub & stone tile",
    afterImg: bathroomImg,
    budget: "$14,200 (vs. $28K initial contractor estimate)",
    outcomes: [
      { icon: DollarSign, text: "50% savings through smart sourcing" },
      { icon: TrendingUp, text: "Monthly rent increased $400/mo" },
      { icon: Clock, text: "4-week turnaround" },
    ],
    quote: "I had quotes for double the price. The Thrifty Designer delivered luxury for half.",
    client: "— Mark T., Spring Hill",
  },
  {
    title: "Boutique Retail Space — Downtown Spring Hill",
    beforeLabel: "Empty 800 sq ft commercial space",
    afterLabel: "Curated boutique with branded experience zones",
    afterImg: commercialImg,
    budget: "$9,800 total design & furnishing budget",
    outcomes: [
      { icon: TrendingUp, text: "Revenue up 35% in first quarter" },
      { icon: Home, text: "Instagram-worthy space drives foot traffic" },
      { icon: DollarSign, text: "Stayed 20% under initial budget" },
    ],
    quote: "They transformed our empty space into a destination. Customers literally come in just to take photos.",
    client: "— Jessica P., Spring Hill",
  },
];

const BeforeAfterSlider = ({ afterImg, afterLabel, beforeLabel }: { afterImg: string; afterLabel: string; beforeLabel: string }) => {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-sm select-none">
      {/* "After" full image */}
      <img src={afterImg} alt={afterLabel} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      {/* "Before" overlay (simulated with a dark overlay on left side) */}
      <div
        className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-warm-cream font-display text-lg font-semibold px-4 text-center">{beforeLabel}</span>
        </div>
      </div>

      {/* Slider handle */}
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-10"
        aria-label="Before and after slider"
      />
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-gold z-[5] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-gold rounded-full flex items-center justify-center shadow-elevated">
          <span className="text-charcoal text-xs font-bold">↔</span>
        </div>
      </div>

      {/* Labels */}
      <span className="absolute bottom-3 left-3 bg-charcoal/80 text-warm-cream text-xs px-2 py-1 rounded-sm z-[5]">Before</span>
      <span className="absolute bottom-3 right-3 bg-gold/90 text-charcoal text-xs px-2 py-1 rounded-sm z-[5]">After</span>
    </div>
  );
};

const CaseStudiesSection = () => {
  return (
    <section id="case-studies" className="section-spacing bg-background">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-sage-light mb-3">Case Studies</p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">
            Real Results, <span className="italic text-sage">Real Savings</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Measurable outcomes that prove great design doesn't require a massive budget.
          </p>
        </div>

        <div className="space-y-20">
          {caseStudies.map((cs, i) => (
            <div key={i} className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}>
              <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                <BeforeAfterSlider afterImg={cs.afterImg} afterLabel={cs.afterLabel} beforeLabel={cs.beforeLabel} />
              </div>
              <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                <h3 className="text-2xl font-display font-semibold text-foreground mb-2">{cs.title}</h3>
                <p className="text-sm font-medium text-gold mb-6">{cs.budget}</p>
                <div className="space-y-4 mb-6">
                  {cs.outcomes.map((o, oi) => (
                    <div key={oi} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-sage-muted flex items-center justify-center flex-shrink-0">
                        <o.icon size={16} className="text-sage" />
                      </div>
                      <span className="text-foreground font-medium">{o.text}</span>
                    </div>
                  ))}
                </div>
                <blockquote className="border-l-2 border-gold pl-4 italic text-muted-foreground">
                  "{cs.quote}"
                  <cite className="block mt-2 text-sm not-italic font-medium text-foreground">{cs.client}</cite>
                </blockquote>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
