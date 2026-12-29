// schema.org records for search engines and AI assistants, built from the same content the pages show.
import type { Business, DivePackage, Faq } from "./content.ts";

const businessId = (site: URL) => new URL("/#business", site).href;

export function businessSchema(business: Business, site: URL, image: string) {
  return {
    "@type": "SportsActivityLocation",
    "@id": businessId(site),
    name: business.name,
    description: `Scuba diving in ${business.locality}, ${business.country}. Dives are arranged on WhatsApp.`,
    url: site.href,
    image: new URL(image, site).href,
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.locality,
      addressRegion: business.region,
      addressCountry: business.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: business.latitude, longitude: business.longitude },
    hasMap: business.directionsUrl,
    sameAs: business.social.map(({ url }) => url),
  };
}

export function breadcrumbSchema(name: string, url: URL, site: URL) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.href },
      { "@type": "ListItem", position: 2, name, item: url.href },
    ],
  };
}

export function packageSchema({ id, data }: DivePackage, site: URL) {
  const offers = [
    { price: data.priceUsd, priceCurrency: "USD" },
    { price: data.priceLkr, priceCurrency: "LKR" },
  ].filter(({ price }) => price !== null);
  return {
    "@type": "Service",
    name: data.name,
    description: data.description,
    url: new URL(`/dive-packages#${id}`, site).href,
    provider: { "@id": businessId(site) },
    offers: offers.map((offer) => ({ "@type": "Offer", ...offer })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
