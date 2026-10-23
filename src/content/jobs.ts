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
      "Design and build scalable data pipelines on Oracle Cloud and Databricks. Work with cutting-edge lakehouse architectures to deliver real-time analytics for enterprise clients.",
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
      "Partner with enterprise clients to translate business challenges into data-driven solutions. Lead analytics engagements across supply chain, manufacturing, and utilities.",
    requirements: [
      "3+ years in analytics consulting or business intelligence",
      "Proficiency in SQL, Power BI, or Tableau",
      "Experience in manufacturing, pharma, or utilities domain",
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
      "Lead cloud migration and modernisation engagements. Design hybrid and multi-cloud architectures on Oracle Cloud and Databricks for enterprise data platforms.",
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
