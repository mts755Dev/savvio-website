import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  SUPPORT_EMAIL,
  faqs,
} from "@/lib/site";

export const organizationId = `${SITE_URL}/#organization`;
export const websiteId = `${SITE_URL}/#website`;
export const appId = `${SITE_URL}/#app`;

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/assets/icon.png`,
        email: SUPPORT_EMAIL,
        sameAs: [APP_STORE_URL, PLAY_STORE_URL],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: `${SITE_NAME} — ${SITE_TAGLINE}`,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        publisher: { "@id": organizationId },
        inLanguage: "en",
      },
    ],
  };
}

export function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: SITE_NAME,
        alternateName: `${SITE_NAME}: ${SITE_TAGLINE}`,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        image: `${SITE_URL}/screens/01-hero.jpg`,
        applicationCategory: "ShoppingApplication",
        operatingSystem: "iOS, Android",
        downloadUrl: [APP_STORE_URL, PLAY_STORE_URL],
        installUrl: [APP_STORE_URL, PLAY_STORE_URL],
        offers: [
          {
            "@type": "Offer",
            name: "Free",
            price: "0",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Pro monthly",
            price: "6.99",
            priceCurrency: "USD",
          },
          {
            "@type": "Offer",
            name: "Pro yearly",
            price: "49.99",
            priceCurrency: "USD",
          },
        ],
        publisher: { "@id": organizationId },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        url: `${SITE_URL}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function breadcrumbGraph(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}
