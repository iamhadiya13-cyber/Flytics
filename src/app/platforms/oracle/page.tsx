import type { Metadata } from "next";
import PlatformLayout from "@/components/sections/PlatformLayout";

export const metadata: Metadata = {
  title: "Oracle Partnership & Services | Flytics",
  description:
    "Oracle Cloud Infrastructure (OCI), Autonomous Database, Oracle Data Integrator (ODI), and GoldenGate migration services by certified Flytics architects.",
};

const services = [
  {
    title: "Autonomous Data Warehouse (ADW)",
    description: "Architecting self-tuning, auto-scaling data warehouses on OCI that eliminate DBA overhead and guarantee SLA performance.",
  },
  {
    title: "Oracle GoldenGate & Zero-Downtime Migration",
    description: "Continuous log-based change data capture (CDC) replicating mission-critical transactional databases with zero disruption.",
  },
  {
    title: "Oracle Data Integrator (ODI) Modernization",
    description: "Refactoring legacy ODI mappings into scalable cloud pipelines, automated ELT patterns, and modern scheduling frameworks.",
  },
  {
    title: "Oracle Analytics Cloud (OAC)",
    description: "Enterprise semantic modeling, governed self-service dashboards, and machine learning augmented data storytelling.",
  },
  {
    title: "OCI Landing Zones & Security",
    description: "Deploying CIS-compliant Oracle Cloud Infrastructure compartments, VCN peering, and IAM policies for enterprise compliance.",
  },
  {
    title: "Oracle EPM & Hyperion Cloud",
    description: "Modernizing financial planning, consolidation, and narrative reporting to Oracle Enterprise Performance Management Cloud.",
  },
];

export default function OraclePlatformPage() {
  return (
    <PlatformLayout
      name="Oracle"
      logoSrc="/partners/oracle.svg"
      eyebrow="Oracle Partner"
      title="Oracle Cloud Infrastructure & Database Engineering"
      description="From Exadata performance tuning and GoldenGate real-time pipelines to Autonomous Database migrations, our architects know the Oracle stack end to end."
      ctaLabel="Book an Oracle Architecture Assessment"
      highlights={[
        { title: "Certified architects", text: "OCI and database specialists on every engagement" },
        { title: "Continuous cutover", text: "GoldenGate log-based change data capture" },
        { title: "Analytics and planning", text: "Oracle Analytics Cloud and EPM Cloud" },
      ]}
      sectionTitle="Our Oracle practice"
      sectionDescription="Deep architectural know-how across the full spectrum of Oracle data products."
      services={services}
    />
  );
}
