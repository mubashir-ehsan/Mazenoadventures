import { SEO_CONFIG, absoluteUrl } from "@/lib/seo";

type BreadcrumbItem = { name: string; path: string };

/** schema.org BreadcrumbList using absolute URLs from the live domain. */
export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type TouristTripInput = {
  name: string;
  description: string;
  path: string;
  image?: string;
  durationDays?: number;
  price?: string;
  locationName: string;
  region?: string;
  tourType?: string;
};

/** schema.org TouristTrip for an expedition or trekking detail page. */
export function touristTripSchema(input: TouristTripInput) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    image: input.image ? absoluteUrl(input.image) : absoluteUrl(SEO_CONFIG.defaultImage),
    touristType: input.tourType || "AdventureSeeker",
    provider: {
      "@type": "TravelAgency",
      name: SEO_CONFIG.siteName,
      url: SEO_CONFIG.baseUrl,
    },
    location: {
      "@type": "Place",
      name: input.locationName,
      address: {
        "@type": "PostalAddress",
        addressRegion: input.region || "Gilgit-Baltistan",
        addressCountry: "PK",
      },
    },
  };

  if (input.durationDays && input.durationDays > 0) {
    schema.duration = `P${input.durationDays}D`;
  }

  const numericPrice = input.price ? Number(input.price.replace(/[^0-9.]/g, "")) : NaN;
  if (Number.isFinite(numericPrice) && numericPrice > 0) {
    schema.offers = {
      "@type": "Offer",
      price: String(numericPrice),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: absoluteUrl(input.path),
    };
  }

  return schema;
}

type PlaceInput = {
  name: string;
  description: string;
  path: string;
  image?: string;
  region?: string;
  locality?: string;
};

/** schema.org Place for a destination detail page. */
export function placeSchema(input: PlaceInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    image: input.image ? absoluteUrl(input.image) : absoluteUrl(SEO_CONFIG.defaultImage),
    address: {
      "@type": "PostalAddress",
      addressLocality: input.locality || "Gilgit-Baltistan",
      addressRegion: input.region || "Gilgit-Baltistan",
      addressCountry: "PK",
    },
  };
}

type FAQItem = { question: string; answer: string };

/** schema.org FAQPage for on-page question/answer content. */
export function faqPageSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

type ListItem = { name: string; path: string; image?: string };

/** CollectionPage + ItemList for category/hub pages. */
export function itemListSchema(name: string, path: string, items: ListItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: absoluteUrl(path),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
        ...(item.image ? { image: absoluteUrl(item.image) } : {}),
      })),
    },
  };
}

/** Site-wide LocalBusiness/TravelAgency schema (also embedded statically in index.html). */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SEO_CONFIG.baseUrl}/#organization`,
    name: SEO_CONFIG.siteName,
    url: SEO_CONFIG.baseUrl,
    description: SEO_CONFIG.defaultDescription,
    telephone: "+92 345 9160113",
    email: ["akhtar_nangaparbat@yahoo.com", "akhtarnagabarbat@gmail.com"],
    image: absoluteUrl(SEO_CONFIG.defaultImage),
    areaServed: ["Pakistan", "Gilgit-Baltistan", "Karakoram", "Himalayas"],
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Post Office Tarnishing",
      addressLocality: "Tehsil Shouter",
      addressRegion: "Gilgit-Baltistan",
      addressCountry: "PK",
    },
    geo: { "@type": "GeoCoordinates", latitude: 35.1667, longitude: 74.8333 },
    sameAs: ["https://wa.link/d4d1pg", "https://github.com/mubashir-ehsan/Mazenoadventures"],
  };
}
