const JsonLdSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.thethriftydesigner.com",
    name: "The Thrifty Designer",
    description: "Affordable luxury interior design services in Spring Hill, FL. Full-service design, home staging, remodeling, and space planning for residential and small commercial clients.",
    url: "https://www.thethriftydesigner.com",
    telephone: "+1-352-000-0000", // REPLACE
    email: "hello@thethriftydesigner.com", // REPLACE
    address: {
      "@type": "PostalAddress",
      addressLocality: "Spring Hill",
      addressRegion: "FL",
      postalCode: "34606", // REPLACE
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.4772,
      longitude: -82.5476,
    },
    areaServed: [
      { "@type": "City", name: "Spring Hill" },
      { "@type": "County", name: "Hernando County" },
      { "@type": "City", name: "Brooksville" },
      { "@type": "AdministrativeArea", name: "Tampa Bay Area" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "47", // REPLACE with actual count
      bestRating: "5",
    },
    priceRange: "$$",
    image: "https://www.thethriftydesigner.com/og-image.jpg", // REPLACE
    sameAs: [
      // REPLACE: Add actual social media URLs
      "https://www.yelp.com/biz/the-thrifty-designer-spring-hill",
      "https://www.instagram.com/thethriftydesigner",
      "https://www.facebook.com/thethriftydesigner",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Interior Design Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Full-Service Interior Design", description: "Complete room or whole-home design" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Home Staging", description: "Professional staging for home sellers" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Remodel & Space Planning", description: "Smart remodels and space optimization" } },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default JsonLdSchema;
