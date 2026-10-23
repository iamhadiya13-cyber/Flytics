import type { Metadata } from "next";
import PlatformLayout from "@/components/sections/PlatformLayout";

export const metadata: Metadata = {
  title: "Databricks Lakehouse Partnership & Services | Flytics",
  description:
    "Official Databricks partner specializing in Delta Lake, Unity Catalog governance, Delta Live Tables, and MLflow architectures.",
};

const services = [
  {
    title: "Medallion Lakehouse Architecture",
    description: "Designing structured Bronze (raw ingestion), Silver (cleansed & joined), and Gold (business aggregates) layers using Delta Lake ACID transactions.",
  },
  {
    title: "Unity Catalog Central Governance",
    description: "Implementing fine-grained access control, automated column-level lineage, data discovery, and cross-cloud governance for enterprise data assets.",
  },
  {
    title: "Delta Live Tables (DLT) Streaming",
    description: "Constructing declaratively managed streaming pipelines with built-in data quality expectations, automated maintenance, and auto-scaling compute.",
  },
  {
    title: "MLflow & Generative AI Pipelines",
    description: "Productionizing machine learning lifecycle management, feature stores, model registries, and LLM fine-tuning workflows on Databricks.",
  },
  {
    title: "Lakehouse FinOps & Cost Optimization",
    description: "Analyzing cluster utilization, photon engine tuning, spot instance orchestration, and serverless compute sizing to slash cloud TCO.",
  },
  {
    title: "Legacy DW to Databricks Migration",
    description: "Refactoring legacy Teradata, Netezza, Exadata, and Snowflake workloads to native Databricks SQL with zero disruption.",
  },
];

export default function DatabricksPlatformPage() {
  return (
    <PlatformLayout
      name="Databricks"
      logoSrc="/partners/databricks.svg"
      eyebrow="Databricks Partner"
      title="Databricks Lakehouse & Data Intelligence Platform"
      description="Unify data engineering, analytics and AI on one platform. We build production-grade lakehouse architectures with governance and cost control built in."
      ctaLabel="Book a Databricks Architecture Assessment"
      highlights={[
        { title: "Certified engineers", text: "Platform architects and Spark engineers" },
        { title: "Unified governance", text: "Unity Catalog access control and lineage" },
        { title: "Streaming at scale", text: "Delta Live Tables pipelines" },
      ]}
      sectionTitle="Our Databricks practice"
      sectionDescription="Proven engineering that turns lakehouse theory into working enterprise platforms."
      services={services}
    />
  );
}
