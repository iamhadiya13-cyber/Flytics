import type { Metadata } from "next";

const BASE_URL = "https://flytics.com";

interface PageMetadataOptions {
  /** Page title — appended to the site name */
  title: string;
  /** Meta description for the page */
  description: string;
  /** Canonical path, e.g. "/solutions/supply-chain" */
  path?: string;
  /** Optional OG image path relative to BASE_URL */
  ogImage?: string;
  /** If true, prevent indexing of the page */
  noIndex?: boolean;
}

/**
 * Generate a consistent Metadata object for any page.
 * Handles OG tags, Twitter cards, and canonical URL.
 */
export function generatePageMetadata({
  title,
  description,
  path = "/",
  ogImage = "/og-default.png",
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = `${BASE_URL}${path}`;
  const ogImageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${BASE_URL}${ogImage}`;

  return {
    title: `${title} | Flytics`,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | Flytics`,
      description,
      url: canonicalUrl,
      siteName: "Flytics",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Flytics`,
      description,
      images: [ogImageUrl],
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
