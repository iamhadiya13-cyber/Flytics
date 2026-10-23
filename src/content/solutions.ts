import type { Solution } from "@/types/content";

/** The four services. Copy supplied by the client; edit text here only. */
export const solutions: Solution[] = [
  {
    id: "data-engineering",
    slug: "data-engineering",
    title: "Data Engineering",
    tagline: "Stable data pipelines",
    description:
      "Legacy systems often keep critical information trapped in silos. We design and deploy cloud architecture using Databricks Delta Lake and Oracle Cloud to collect, format, and store your data safely.",
    icon: "Database",
    features: [
      "Delta Live Tables (DLT) pipeline construction",
      "Oracle GoldenGate CDC real-time data ingestion",
      "Cloud migration from legacy data warehouses to Databricks Delta Lake",
      "Automated data quality validation and monitoring",
    ],
    outcomes: [],
    evidence:
      "Reduced operational reporting cycles from 3 days to real-time for an enterprise logistics team using Databricks Delta Live Tables and Oracle GoldenGate.",
  },
  {
    id: "analytics-business-intelligence",
    slug: "analytics-business-intelligence",
    title: "Analytics & Business Intelligence",
    tagline: "Visual clarity for complex systems",
    description:
      "Raw spreadsheets rarely offer perspective. We build accurate dashboards in Oracle Analytics Cloud and Databricks SQL that allow leadership to track progress without depending on technical teams for basic queries.",
    icon: "BarChart3",
    features: [
      "Executive and operational dashboards",
      "Oracle Analytics Cloud (OAC) integration",
      "Databricks SQL queries for real-time reporting",
      "Self-service reporting structures for business teams",
    ],
    outcomes: [],
  },
  {
    id: "data-integration",
    slug: "data-integration",
    title: "Data Integration",
    tagline: "Unified operational records",
    description:
      "Disparate tools create fragmented records. We link your Oracle ERP, CRM platforms, and transactional databases into a single reference point so every team works from identical figures.",
    icon: "Network",
    features: [
      "Real-time change data capture (CDC) with Oracle GoldenGate",
      "Custom REST API and web service connections",
      "Unified customer, product, and financial datasets",
      "Legacy database synchronization",
    ],
    outcomes: [],
  },
  {
    id: "machine-learning-ai",
    slug: "machine-learning-ai",
    title: "Machine Learning & Artificial Intelligence",
    tagline: "Predictive models for routine operations",
    description:
      "Moving beyond historical reporting requires structure. We build focused Databricks MLflow models to help predict demand, automate repetitive work, and reduce operational errors.",
    icon: "Cpu",
    features: [
      "Demand forecasting and trend prediction",
      "End-to-end MLflow lifecycle management and model tracking",
      "Automated operational workflows",
      "Custom generative AI and LLM integration for enterprise data",
    ],
    outcomes: [],
  },
];
