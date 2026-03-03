import { useState } from "react";
import { Send, MapPin, Phone, Mail, Clock } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(1, "Phone is required").max(20),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  message: z.string().trim().max(2000).optional(),
});

const projectTypes = ["Full-Service Design", "Home Staging", "Remodel & Space Planning", "Concierge Procurement", "Commercial Design", "Other"];
const budgets = ["Under $2,000", "$2,000 – $5,000", "$5,000 – $10,000", "$10,000 – $25,000", "$25,000+"];
const timelines = ["ASAP", "1–2 months", "3–6 months", "6+ months", "Just exploring"];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", projectType: "", budget: "", timeline: "", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }
    setLoading(true);
    // REPLACE: Send to your form handler (e.g., Supabase Edge Function, Formspree, etc.)
    setTimeout(() => {
      toast.success("Thank you! We'll be in touch within 24 hours.");
      setForm({ name: "", email: "", phone: "", projectType: "", budget: "", timeline: "", message: "" });
      setLoading(false);
    }, 1000);
  };

  const selectClass = "w-full px-4 py-3 bg-background border border-border rounded-sm text-foreground focus:outline-none focus:ring-2 focus:ring-sage/50 appearance-none";
  const inputClass = "w-full px-4 py-3 bg-background border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/50";

  return (
    <section id="contact" className="section-spacing bg-background">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-sage-light mb-3">Get Started</p>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">
            Book Your Free <span className="italic text-sage">Consultation</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Tell us about your project and we'll reach out within 24 hours to schedule your complimentary 30-minute design consultation.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <input type="text" placeholder="Full Name *" value={form.name} onChange={(e) => update("name", e.target.value)} className={inputClass} required maxLength={100} />
              <input type="email" placeholder="Email Address *" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputClass} required maxLength={255} />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <input type="tel" placeholder="Phone Number *" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputClass} required maxLength={20} />
              <select value={form.projectType} onChange={(e) => update("projectType", e.target.value)} className={selectClass} required>
                <option value="">Project Type *</option>
                {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <select value={form.budget} onChange={(e) => update("budget", e.target.value)} className={selectClass} required>
                <option value="">Budget Range *</option>
                {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <select value={form.timeline} onChange={(e) => update("timeline", e.target.value)} className={selectClass} required>
                <option value="">Timeline *</option>
                {timelines.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <textarea
              placeholder="Tell us about your project (optional)"
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              className={`${inputClass} min-h-[120px] resize-y`}
              maxLength={2000}
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold text-charcoal py-4 rounded-sm font-semibold text-lg hover:bg-gold-muted transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Request Free Consultation"}
            </button>
            <p className="text-xs text-muted-foreground text-center">
              Free 30-minute consultation · No obligation · Response within 24 hours
            </p>
          </form>

          {/* Sidebar info + map */}
          <div className="md:col-span-2 space-y-8">
            <div className="space-y-5">
              {[
                { icon: MapPin, label: "Spring Hill, FL", sub: "Serving Hernando County & Tampa Bay Area" },
                { icon: Phone, label: "(352) 000-0000", sub: "REPLACE: Your phone number" },
                { icon: Mail, label: "hello@thethriftydesigner.com", sub: "REPLACE: Your email" },
                { icon: Clock, label: "Mon–Fri 9am–6pm", sub: "Weekend consultations by appointment" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-sage-muted flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-sage" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps embed — REPLACE src with your actual embed URL */}
            <div className="rounded-sm overflow-hidden border border-border aspect-[4/3]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56141.37959990955!2d-82.55!3d28.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c29a5c7b5c5f3d%3A0x4e9e0b7b0b0b0b0b!2sSpring%20Hill%2C%20FL!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Thrifty Designer location in Spring Hill, FL"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
