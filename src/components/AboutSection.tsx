import ownerImg from "@/assets/owner-portrait.jpg";
import { Award, Heart, Leaf } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-spacing bg-secondary/50">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative">
            <img
              src={ownerImg}
              alt="Owner of The Thrifty Designer, interior designer in Spring Hill FL"
              className="rounded-sm w-full max-w-md mx-auto shadow-elevated"
              loading="lazy"
            />
            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-gold text-charcoal px-6 py-3 rounded-sm shadow-medium">
              <p className="font-display text-lg font-bold">8+ Years</p>
              <p className="text-xs font-medium">Design Excellence</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-sage-light mb-3">About</p>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mb-6">
              Meet <span className="italic text-sage">Your Designer</span>
            </h2>

            {/* REPLACE: Owner name and bio with actual info */}
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Hi, I'm <strong className="text-foreground">[Owner Name]</strong>, founder of The Thrifty Designer. I believe that everyone deserves a beautiful home—regardless of budget. After years working with high-end firms, I saw how much clients were overpaying for the same results.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              My "thrifty design" philosophy isn't about cutting corners—it's about knowing where to invest and where to save. I leverage trade relationships, smart sourcing, and creative problem-solving to deliver spaces that look like they cost twice what they did. Based right here in Spring Hill, I understand our local market, climate, and lifestyle.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: Award, label: "ASID Certified" },
                { icon: Heart, label: "Value-First Philosophy" },
                { icon: Leaf, label: "Eco-Conscious Sourcing" },
              ].map((c, i) => (
                <div key={i} className="text-center p-4 bg-card rounded-sm border border-border">
                  <c.icon size={24} className="text-sage mx-auto mb-2" />
                  <p className="text-xs font-medium text-muted-foreground">{c.label}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted-foreground italic">
              {/* STEP-BY-STEP: Replace [Owner Name] above, update credentials, and swap owner-portrait.jpg with your actual photo */}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
