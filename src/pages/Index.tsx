import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import UpsellSection from "@/components/UpsellSection";
import LeadMagnetSection from "@/components/LeadMagnetSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import JsonLdSchema from "@/components/JsonLdSchema";

const Index = () => {
  useEffect(() => {
    document.title = "The Thrifty Designer | Affordable Luxury Interior Design in Spring Hill, FL";
    
    // Set meta description
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "The Thrifty Designer offers affordable luxury interior design, home staging, and remodel services in Spring Hill, FL. High-end design at smart budgets. Book a free consultation today.");
  }, []);

  return (
    <>
      <JsonLdSchema />
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <PortfolioSection />
        <CaseStudiesSection />
        <TestimonialsSection />
        <AboutSection />
        <UpsellSection />
        <LeadMagnetSection />
        <ContactSection />
      </main>
      <FooterSection />

      {/* 
        ANALYTICS PLACEHOLDERS:
        
        Google Analytics — Replace GA_MEASUREMENT_ID with your actual ID:
        <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
        Add to index.html <head>:
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'GA_MEASUREMENT_ID');

        Facebook Pixel — Replace YOUR_PIXEL_ID:
        Add to index.html <head>:
        !function(f,b,e,v,n,t,s){...}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', 'YOUR_PIXEL_ID');
        fbq('track', 'PageView');

        Calendly Integration:
        Replace the "Book Free 30-min Consultation" href="#contact" links with:
        onClick={() => window.Calendly?.initPopupWidget({url: 'https://calendly.com/YOUR_LINK'})}
        And add to index.html: <script src="https://assets.calendly.com/assets/external/widget.js"></script>
      */}
    </>
  );
};

export default Index;
