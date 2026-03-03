import { Star } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-padding max-w-7xl mx-auto py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* NAP */}
          <div className="md:col-span-2">
            <h3 className="font-display text-2xl font-semibold mb-4">The Thrifty Designer</h3>
            <address className="not-italic text-sm opacity-70 leading-relaxed mb-4">
              {/* REPLACE: Your actual address */}
              Spring Hill, FL 34606<br />
              Serving Hernando County, Pasco County & the Greater Tampa Bay Area<br /><br />
              Phone: <a href="tel:+13520000000" className="underline">(352) 000-0000</a><br />
              Email: <a href="mailto:hello@thethriftydesigner.com" className="underline">hello@thethriftydesigner.com</a>
            </address>
            <p className="text-xs opacity-40">© {new Date().getFullYear()} The Thrifty Designer. All rights reserved.</p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-70">
              {["Services", "Portfolio", "Case Studies", "About", "Contact"].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase().replace(/ /g, "-")}`} className="hover:opacity-100 transition-opacity">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Social + Trust */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="space-y-3 text-sm">
              {/* REPLACE: Add actual social media URLs */}
              <a href="#" className="block opacity-70 hover:opacity-100 transition-opacity">Instagram</a>
              <a href="#" className="block opacity-70 hover:opacity-100 transition-opacity">Pinterest</a>
              <a href="#" className="block opacity-70 hover:opacity-100 transition-opacity">Facebook</a>
              <a href="#" className="block opacity-70 hover:opacity-100 transition-opacity">Houzz</a>
            </div>
            <div className="mt-6 flex items-center gap-4">
              {/* Trust badges */}
              <div className="flex items-center gap-1 bg-sage-light/20 px-3 py-1.5 rounded-sm">
                <Star size={14} className="fill-gold text-gold" />
                <span className="text-xs font-medium">Yelp</span>
              </div>
              <div className="bg-sage-light/20 px-3 py-1.5 rounded-sm">
                <span className="text-xs font-medium">BBB</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-sage-light/20">
        <div className="section-padding max-w-7xl mx-auto py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs opacity-40">
          <span>Interior Design Services in Spring Hill, FL · Hernando County · Tampa Bay</span>
          <div className="flex gap-4">
            <a href="#" className="hover:opacity-100">Privacy Policy</a>
            <a href="#" className="hover:opacity-100">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
