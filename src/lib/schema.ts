/**
 * JSON-LD Structured Data helpers for SEO.
 * Outputs schema.org-compliant objects to embed in <script type="application/ld+json">.
 */

const BASE_URL = "https://flytics.com";

interface BreadcrumbItem {
  name: string;
  href: string;
}

/**
 * Generate Organization structured data.
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Flytics",
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    description:
      "Flytics is a data engineering and analytics company, an Oracle and Databricks partner, helping enterprises make smarter business decisions.",
    sameAs: [
      "https://www.linkedin.com/company/flytics",
      "https://twitter.com/flytics",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "contact@flytics.com",
      availableLanguage: ["English"],
    },
  } as const;
}

/**
 * Generate WebSite structured data with search action.
 */
export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Flytics",
    url: BASE_URL,
    description:
      "Ease of Business Decision – Data engineering, analytics, and cloud migration solutions.",
    publisher: {
      "@type": "Organization",
      name: "Flytics",
      url: BASE_URL,
    },
  } as const;
}

/**
 * Generate BreadcrumbList structured data from an array of breadcrumb items.
 */
export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.href}`,
    })),
  };
}
