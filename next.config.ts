import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...["oracle", "databricks", "claude"].map((partner) => ({
        source: `/platforms/${partner}`,
        destination: "/platforms",
        permanent: true,
      })),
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
      { source: "/work/pharma-cloud-data-migration", destination: "/work", permanent: true },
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
