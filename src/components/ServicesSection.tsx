import { Palette, Home, Ruler, Package, Check } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Affordable Full-Service Design",
    description: "Complete room or whole-home design with curated furnishings, color palettes, and layout plans—all within your budget.",
    tiers: [
      { name: "Essentials", price: "From $1,500", features: ["Single room redesign", "Color & material palette", "Furniture sourcing list", "2 revision rounds"] },
      { name: "Signature", price: "From $3,500", features: ["Up to 3 rooms", "Custom mood boards", "Vendor coordination", "Project management", "3D renderings"] },
      { name: "Whole Home", price: "From $7,500", features: ["Full home design", "Phased budget plan", "Procurement support", "Installation day", "60-day follow-up"] },
    ],
  },
  {
    icon: Home,
    title: "Home Staging for Sellers",
    description: "Strategic staging that helps Spring Hill homes sell faster and for more. We use your existing pieces plus smart rentals.",
    tiers: [
      { name: "Consultation", price: "From $350", features: ["Walkthrough & report", "Room-by-room staging plan", "DIY styling tips", "Photo-ready checklist"] },
      { name: "Occupied Staging", price: "From $1,200", features: ["Use existing furniture", "Accessory sourcing", "Professional styling", "Photography coordination"] },
      { name: "Vacant Staging", price: "From $2,500", features: ["Furniture rental", "Full staging setup", "30-day rental period", "De-staging included"] },
    ],
  },
  {
    icon: Ruler,
    title: "Remodel & Space Planning",
    description: "Smart remodels that maximize ROI. We plan layouts, coordinate contractors, and keep your renovation on budget.",
    tiers: [
      { name: "Space Plan", price: "From $800", features: ["Floor plan optimization", "Traffic flow analysis", "Furniture layout", "Contractor referrals"] },
      { name: "Remodel Design", price: "From $3,000", features: ["Full design plans", "Material selections", "Contractor coordination", "Budget tracking"] },
      { name: "Turnkey Remodel", price: "From $8,000+", features: ["Design through install", "GC management", "Weekly updates", "Warranty coordination"] },
    ],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-spacing bg-background">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-sage-light mb-3">Our Services</p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">
            Design Services That Fit <span className="italic text-sage">Your Budget</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Transparent pricing with no hidden fees. Every project starts with a free 30-minute consultation.
          </p>
        </div>

        <div className="space-y-20">
          {services.map((service, si) => (
            <div key={si}>
              <div className="flex items-center gap-3 mb-3">
                <service.icon size={24} className="text-sage" />
                <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground">{service.title}</h3>
              </div>
              <p className="text-muted-foreground mb-8 max-w-2xl text-lg">{service.description}</p>

              <div className="grid md:grid-cols-3 gap-6">
                {service.tiers.map((tier, ti) => (
                  <div
                    key={ti}
                    className={`rounded-sm p-8 border transition-shadow hover:shadow-medium ${
                      ti === 1 ? "bg-sage-muted border-sage/20" : "bg-card border-border"
                    }`}
                  >
                    {ti === 1 && (
                      <span className="text-xs font-bold uppercase tracking-widest text-sage mb-3 block">Most Popular</span>
                    )}
                    <h4 className="text-xl font-display font-semibold text-foreground">{tier.name}</h4>
                    <p className="text-2xl font-display font-bold text-sage mt-2 mb-6">{tier.price}</p>
                    <ul className="space-y-3">
                      {tier.features.map((f, fi) => (
                        <li key={fi} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Check size={16} className="text-sage mt-0.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className={`mt-8 block text-center py-3 rounded-sm text-sm font-semibold transition-colors ${
                        ti === 1
                          ? "bg-primary text-primary-foreground hover:bg-sage-light"
                          : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      }`}
                    >
                      Get Started
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
