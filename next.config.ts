import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/leadership", destination: "/life-at-flytics", permanent: true },
      { source: "/platforms/:path*", destination: "/partnerships", permanent: true },
      { source: "/work/pharma-cloud-data-migration", destination: "/case-studies", permanent: true },
      { source: "/work/:path*", destination: "/case-studies/:path*", permanent: true },
      ...["data-engineering", "analytics-business-intelligence", "data-integration"].map((slug) => ({
        source: `/solutions/${slug}`,
        destination: `/services/${slug}`,
        permanent: true,
      })),
      {
        source: "/solutions/machine-learning-ai",
        destination: "/services/artificial-intelligence-machine-learning",
        permanent: true,
      },
      {
        source: "/solutions/supply-chain-risk-management",
        destination: "/solutions/supply-chain-risk-assessment",
        permanent: true,
      },
      {
        source: "/solutions/sql-to-spark-sql-migration",
        destination: "/solutions/etl-to-cloud-migration",
        permanent: true,
      },
      { source: "/industries/pharma", destination: "/industries", permanent: true },
      { source: "/industries/retail-cpg", destination: "/industries/retail-fmcg", permanent: true },
      { source: "/industries/hospitality-real-estate", destination: "/industries/hospitality", permanent: true },
      {
        source: "/case-studies/:slug(national-utility-grid-analytics|smart-factory-iot-modernisation)",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/insights/:slug(real-time-supply-chain-analytics-lakehouse|inventory-refresh-schedule)",
        destination: "/insights/earlier-supply-chain-reports",
        permanent: true,
      },
      {
        source: "/insights/oracle-to-databricks-migration-blueprint",
        destination: "/insights/migration-accuracy",
        permanent: true,
      },
      {
        source: "/insights/:slug(utility-grid-smart-meter-modernisation|smart-meter-readings)",
        destination: "/insights",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
