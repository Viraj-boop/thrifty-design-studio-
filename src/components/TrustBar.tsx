import { Star, Home, Users, Award } from "lucide-react";

const metrics = [
  { icon: Star, value: "4.9★", label: "Yelp Rating", subtext: "47 Reviews" },
  { icon: Home, value: "120+", label: "Projects Completed", subtext: "Residential & Commercial" },
  { icon: Users, value: "98%", label: "Client Satisfaction", subtext: "Would Refer Us" },
  { icon: Award, value: "8+", label: "Years Experience", subtext: "Spring Hill, FL" },
];

const TrustBar = () => {
  return (
    <section className="bg-primary text-primary-foreground py-8 md:py-10">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {metrics.map((m, i) => (
            <div key={i} className="text-center md:text-left">
              <m.icon size={20} className="mx-auto md:mx-0 mb-2 opacity-60" />
              <div className="text-2xl md:text-3xl font-display font-bold">{m.value}</div>
              <div className="text-sm font-medium opacity-90 mt-1">{m.label}</div>
              <div className="text-xs opacity-60 mt-0.5">{m.subtext}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
