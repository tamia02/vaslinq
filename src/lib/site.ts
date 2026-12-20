// Single source of truth for business identity (NAP), used by metadata,
// JSON-LD and the footer. Services are delivered online from a Kanpur home base.

export const SITE_URL = "https://www.vaslix.com";

export const BUSINESS = {
  name: "Vaslix",
  legalName: "Vaslix",
  tagline: "Custom Software, ERP, CRM and Business Apps in India",
  email: "tasmiya@vaslix.com",
  personalEmail: "tasmiyasiddiqui457@gmail.com",
  phone: "+91-9236793349",
  phoneDisplay: "+91 92367 93349",
  founder: "Tasmiya Siddiqui",
  udyamRegistration: "UDYAM-UP-43-0193139",
  address: {
    street: "B-16",
    postalCode: "208014",
    city: "Kanpur",
    region: "Uttar Pradesh",
    country: "IN",
    countryName: "India",
  },
  areaServed: ["Kanpur", "Uttar Pradesh", "India", "Worldwide"],
  sameAs: [
    "https://www.linkedin.com/company/vaslix",
    "https://clutch.co/profile/vaslix",
    "https://www.goodfirms.co/company/vaslix",
  ],
};

export const addressLine = () => `${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}, ${BUSINESS.address.countryName}`;

// Organization markup describes the online business without implying a walk-in office.
export function siteJsonLd() {
  const a = BUSINESS.address;
  const postal = { "@type": "PostalAddress", streetAddress: a.street, postalCode: a.postalCode, addressLocality: a.city, addressRegion: a.region, addressCountry: a.country };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BUSINESS.name,
        url: SITE_URL,
        image: `${SITE_URL}/og.png`,
        logo: `${SITE_URL}/logo.png`,
        description:
          "Vaslix is a custom software development company in Kanpur, Uttar Pradesh. It builds manufacturing and construction ERP systems, CRMs, mobile apps, web applications and websites for businesses across India.",
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        address: postal,
        founder: { "@type": "Person", name: BUSINESS.founder, jobTitle: "Founder & AI Strategist" },
        areaServed: [
          { "@type": "City", name: "Kanpur" },
          { "@type": "AdministrativeArea", name: "Uttar Pradesh" },
          { "@type": "Country", name: "India" },
          { "@type": "Place", name: "Worldwide" },
        ],
        knowsAbout: [
          "Manufacturing ERP",
          "Construction project management software",
          "Customer relationship management",
          "Mobile app development",
          "Website design",
          "Website development",
          "E-commerce development",
          "Artificial intelligence",
          "AI agents",
          "WhatsApp chatbots",
          "AI voice agents",
          "Business process automation",
          "Custom software development",
          "SaaS development",
          "CRM automation",
          "Lead generation",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Software development and integrations",
          itemListElement: [
            "Custom ERP development",
            "Manufacturing ERP",
            "Construction ERP",
            "Custom CRM development",
            "Mobile and web apps",
            "AI WhatsApp chatbots",
            "AI voice calling agents",
            "Website AI chatbots",
            "Business & CRM automation",
            "Custom software & SaaS development",
            "Premium websites & 3D web experiences",
          ].map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })),
        },
        sameAs: BUSINESS.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS.name,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
    ],
  };
}
