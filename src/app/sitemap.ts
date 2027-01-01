import type { MetadataRoute } from "next";
import { getOfferingPath, solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import { insights } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://flytics.com";

  const staticDate = new Date("2025-01-01T00:00:00Z");

  // Static core routes
  const staticRoutes = [
    "",
    "/solutions",
    "/services",
    "/partnerships",
    "/case-studies",
    "/industries",
    "/about",
    "/about/our-journey",
    "/careers",
    "/life-at-flytics",
    "/careers/apply",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: staticDate,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route.startsWith("/solutions") || route === "/contact" ? 0.9 : 0.8,
  }));

  // Dynamic services and solutions
  const offeringRoutes = solutions.map((offering) => ({
    url: `${baseUrl}${getOfferingPath(offering)}`,
    lastModified: staticDate,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Dynamic industries
  const industryRoutes = industries.map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    lastModified: staticDate,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // Dynamic case studies
  const caseRoutes = caseStudies.map((cs) => ({
    url: `${baseUrl}/case-studies/${cs.slug}`,
    lastModified: staticDate,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // Dynamic insights
  const insightRoutes = insights.map((art) => ({
    url: `${baseUrl}/insights/${art.slug}`,
    lastModified: staticDate,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...offeringRoutes,
    ...industryRoutes,
    ...caseRoutes,
    ...insightRoutes,
  ];
}
