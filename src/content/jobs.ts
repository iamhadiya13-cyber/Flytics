import type { Job } from "@/types/content";

export const jobs: Job[] = [
  {
    id: "sr-data-engineer",
    slug: "senior-data-engineer",
    title: "Senior Data Engineer",
    department: "Engineering",
    location: "Hyderabad, India (Hybrid)",
    type: "full-time",
    description:
      "Build data pipelines on Oracle Cloud and Databricks for real-time analytics.",
    requirements: [
      "5+ years in data engineering (Spark, Python, SQL)",
      "Experience with Oracle Cloud Infrastructure or Databricks",
      "Strong understanding of data modelling and ETL patterns",
      "Familiarity with CI/CD for data pipelines",
      "Excellent communication and client-facing skills",
    ],
    postedAt: "2024-12-01",
  },
  {
    id: "analytics-consultant",
    slug: "analytics-consultant",
    title: "Analytics Consultant",
    department: "Consulting",
    location: "Mumbai, India (Hybrid)",
    type: "full-time",
    description:
      "Help clients use analytics to solve problems in supply chains, manufacturing, and utilities.",
    requirements: [
      "3+ years in analytics consulting or business intelligence",
      "Proficiency in SQL, Power BI, or Tableau",
      "Experience in manufacturing, utilities, or retail and consumer goods",
      "Strong storytelling and presentation skills",
      "MBA or equivalent preferred",
    ],
    postedAt: "2024-11-15",
  },
  {
    id: "cloud-architect",
    slug: "cloud-solutions-architect",
    title: "Cloud Solutions Architect",
    department: "Engineering",
    location: "Remote, India",
    type: "full-time",
    description:
      "Lead migrations and design hybrid and multi-cloud data platforms on Oracle Cloud and Databricks.",
    requirements: [
      "7+ years in cloud architecture (OCI, AWS, or Azure)",
      "Oracle Cloud certifications preferred",
      "Experience with Terraform, Kubernetes, and IaC",
      "Proven track record of large-scale migration projects",
      "Strong client relationship management",
    ],
    postedAt: "2024-11-20",
  },
];
