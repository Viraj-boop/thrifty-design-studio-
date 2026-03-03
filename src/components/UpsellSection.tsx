import { Package, Truck, ShieldCheck, Clock, Check } from "lucide-react";

const features = [
  { icon: Package, title: "Curated Sourcing", desc: "We find the best pieces at the best prices from 200+ vendor relationships" },
  { icon: Truck, title: "White-Glove Delivery", desc: "Coordinated delivery, assembly, and placement—you don't lift a finger" },
  { icon: ShieldCheck, title: "Quality Guaranteed", desc: "Every item inspected and backed by our satisfaction guarantee" },
  { icon: Clock, title: "Time Savings", desc: "Skip weeks of shopping—we handle the entire procurement process" },
];

const UpsellSection = () => {
  return (
    <section className="section-spacing bg-background">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="bg-primary rounded-sm p-8 md:p-16 text-primary-foreground">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold mb-3 block">Premium Add-On</span>
              <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">
                Concierge <span className="italic text-gold">Procurement</span>
              </h2>
              <p className="opacity-80 text-lg leading-relaxed mb-8">
                Let us handle everything—from sourcing furniture and materials to coordinated delivery and installation. Our trade discounts often save clients 20-40% on retail prices.
              </p>

              <div className="space-y-4 mb-8">
                {features.map((f, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-sage-light/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <f.icon size={18} className="text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{f.title}</h4>
                      <p className="text-sm opacity-70">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-sage-light/10 border border-sage-light/20 rounded-sm p-8">
              <h3 className="text-xl font-display font-semibold mb-2">Procurement Pricing</h3>
              <p className="text-sm opacity-70 mb-6">Added to any design package</p>

              <div className="space-y-4 mb-8">
                {[
                  { tier: "Standard", price: "15% of product cost", desc: "Sourcing + ordering + delivery coordination" },
                  { tier: "Full-Service", price: "20% of product cost", desc: "Everything above + assembly + styling + returns" },
                  { tier: "VIP", price: "25% of product cost", desc: "Priority timeline + exclusive trade-only access" },
                ].map((t, i) => (
                  <div key={i} className="border-b border-sage-light/20 pb-4 last:border-0">
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold">{t.tier}</span>
                      <span className="text-gold font-display font-bold">{t.price}</span>
                    </div>
                    <p className="text-xs opacity-60 mt-1">{t.desc}</p>
                  </div>
                ))}
              </div>

              <a href="#contact" className="block bg-gold text-charcoal text-center py-3 rounded-sm font-semibold hover:bg-gold-muted transition-colors">
                Add to Your Project
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpsellSection;
