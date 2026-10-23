import type { MetadataRoute } from "next";
import { solutions } from "@/content/solutions";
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
    "/platforms",
    "/platforms/oracle",
    "/platforms/databricks",
    "/work",
    "/industries",
    "/about",
    "/careers",
    "/leadership",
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

  // Dynamic solutions
  const solutionRoutes = solutions.map((sol) => ({
    url: `${baseUrl}/solutions/${sol.slug}`,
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
    url: `${baseUrl}/work/${cs.slug}`,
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
    ...solutionRoutes,
    ...industryRoutes,
    ...caseRoutes,
    ...insightRoutes,
  ];
}
