/**
 * ChamiTours — JSON-LD Schema Components
 * Used for structured data (rich snippets) across all pages.
 */

// ─── 1. Local Business / Travel Agency ───────────────────────────────────────
export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "name": "ChamiTours",
    "url": "https://chamitours.com",
    "logo": "https://chamitours.com/images/logo.png",
    "image": "https://chamitours.com/images/hero/sigiriya-fortress-hero.png",
    "description": "Premium guided tours in Hambantota and Southern Sri Lanka. Wildlife safaris, whale watching, Yala National Park, Bundala birdwatching, cultural tours and beach holidays.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No. 123, Beach Road",
      "addressLocality": "Hambantota",
      "addressRegion": "Southern Province",
      "addressCountry": "LK",
      "postalCode": "82000"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "6.1241",
      "longitude": "81.1185"
    },
    "telephone": "+94771234567",
    "email": "hello@chamitours.com",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "08:00",
        "closes": "18:00"
      }
    ],
    "priceRange": "$$",
    "currenciesAccepted": "USD, EUR, LKR",
    "paymentAccepted": "Cash, Credit Card, Bank Transfer",
    "areaServed": {
      "@type": "GeoCircle",
      "geoMidpoint": { "@type": "GeoCoordinates", "latitude": "6.1241", "longitude": "81.1185" },
      "geoRadius": "150000"
    },
    "sameAs": [
      "https://facebook.com/chamitours",
      "https://instagram.com/chamitours",
      "https://twitter.com/chamitours"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "bestRating": "5",
      "worstRating": "1",
      "reviewCount": "230"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Sri Lanka Tour Packages",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "TouristTrip", "name": "Yala Safari Tour" } },
        { "@type": "Offer", "itemOffered": { "@type": "TouristTrip", "name": "Mirissa Whale Watching" } },
        { "@type": "Offer", "itemOffered": { "@type": "TouristTrip", "name": "Bundala Birdwatching" } },
        { "@type": "Offer", "itemOffered": { "@type": "TouristTrip", "name": "Kataragama Temple Tour" } }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── 2. FAQ Page Schema ────────────────────────────────────────────────────
interface FAQItem {
  question: string;
  answer: string;
}

export function FAQSchema({ faqs }: { faqs: FAQItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── 3. Article / Blog Post Schema ────────────────────────────────────────
interface ArticleSchemaProps {
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  url: string;
}

export function ArticleSchema({
  title, description, image, datePublished, dateModified, author = "ChamiTours", url
}: ArticleSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "image": image,
    "datePublished": datePublished,
    "dateModified": dateModified || datePublished,
    "author": {
      "@type": "Organization",
      "name": author,
      "url": "https://chamitours.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "ChamiTours",
      "logo": {
        "@type": "ImageObject",
        "url": "https://chamitours.com/images/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── 4. Tour / Tourist Trip Schema ──────────────────────────────────────
interface TourSchemaProps {
  name: string;
  description: string;
  image: string;
  price?: string;
  duration?: string;
  location?: string;
}

export function TourSchema({ name, description, image, price, duration, location }: TourSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": name,
    "description": description,
    "image": image,
    "touristType": ["Nature Enthusiasts", "Wildlife Lovers", "Adventure Seekers"],
    "itinerary": {
      "@type": "ItemList",
      "name": `${name} Itinerary`
    },
    "provider": {
      "@type": "TravelAgency",
      "name": "ChamiTours",
      "url": "https://chamitours.com"
    },
    ...(price && {
      "offers": {
        "@type": "Offer",
        "price": price,
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    }),
    ...(duration && { "duration": duration }),
    ...(location && {
      "itinerary": {
        "@type": "Place",
        "name": location,
        "address": { "@type": "PostalAddress", "addressCountry": "LK" }
      }
    })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── 5. Breadcrumb Schema ─────────────────────────────────────────────────
interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
