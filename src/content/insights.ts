import type { Article } from "@/types/content";

export const insights: Article[] = [
  {
    id: "oracle-to-databricks-migration-blueprint",
    slug: "oracle-to-databricks-migration-blueprint",
    title: "The Enterprise Blueprint: Migrating Oracle Data Warehouses to Databricks Lakehouse",
    excerpt:
      "A strategic and architectural guide for enterprise architects navigating the transition from legacy Oracle Exadata/ODI systems to modern Databricks Unity Catalog architectures.",
    author: "Rajesh Kumar",
    publishedAt: "2025-01-15",
    category: "Architecture",
    readingTime: 8,
  },
  {
    id: "real-time-supply-chain-analytics-lakehouse",
    slug: "real-time-supply-chain-analytics-lakehouse",
    title: "How Lakehouse Architecture Solves the 72-Hour Supply Chain Blindspot",
    excerpt:
      "Why batch ETL cycles fail modern distribution networks and how Delta Live Tables enable sub-second inventory visibility without infrastructure bloat.",
    author: "Priya Sharma",
    publishedAt: "2025-02-02",
    category: "Supply Chain",
    readingTime: 6,
  },
  {
    id: "utility-grid-smart-meter-modernisation",
    slug: "utility-grid-smart-meter-modernisation",
    title: "Processing 20 Million Smart Meter Readings Daily with Zero Infrastructure Drama",
    excerpt:
      "Architectural lessons learned from scaling utility IoT telemetry on Oracle Cloud Infrastructure and Databricks streaming for predictive outage prevention.",
    author: "Amit Patel",
    publishedAt: "2025-02-20",
    category: "Utilities",
    readingTime: 7,
  },
];
