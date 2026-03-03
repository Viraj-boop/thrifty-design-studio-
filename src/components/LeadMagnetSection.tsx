import { useState } from "react";
import { BookOpen, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

const emailSchema = z.string().trim().email("Please enter a valid email").max(255);

const LeadMagnetSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }

    setLoading(true);
    // REPLACE: Integrate with Mailchimp API
    // POST to your Mailchimp list endpoint with the email
    // Example: fetch('https://YOUR_MAILCHIMP_ENDPOINT', { method: 'POST', body: JSON.stringify({ email }) })
    setTimeout(() => {
      toast.success("Check your inbox! Your Budget-Forward Design Guide is on its way.");
      setEmail("");
      setLoading(false);
    }, 1000);
  };

  return (
    <section className="py-16 bg-sage-muted">
      <div className="section-padding max-w-3xl mx-auto text-center">
        <BookOpen size={40} className="text-sage mx-auto mb-4" />
        <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">
          Free: Budget-Forward Design Guide
        </h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Our top 15 strategies for achieving luxury looks on any budget. Delivered instantly to your inbox—no spam, ever.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 bg-background border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/50"
            required
            maxLength={255}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-sm font-semibold hover:bg-sage-light transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? "Sending..." : "Get the Guide"}
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default LeadMagnetSection;
