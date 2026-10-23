import type { CaseStudy } from "@/types/content";

export const caseStudies: CaseStudy[] = [
  {
    id: "global-cpg-supply-chain",
    slug: "global-cpg-supply-chain",
    title: "Global CPG Supply Chain Visibility & Demand Forecasting",
    client: "Tier-1 Consumer Goods Enterprise",
    industry: "Retail & CPG",
    challenge:
      "A fragmented on-premise data estate across 14 distribution centers led to 72-hour reporting delays, stockouts during promotional surges, and excess inventory carrying costs.",
    solution:
      "Modernized the data platform onto Databricks Lakehouse with Unity Catalog and Delta Live Tables, ingesting POS data in near-real-time and training automated demand-forecasting models.",
    results: [
      "40% reduction in reporting latency (from 72 hours to 15 minutes)",
      "22% reduction in promotional stockouts across regions",
      "\$3.8M annual working capital reduction from optimized inventory",
      "Unified governance and lineage across 200+ tables",
    ],
    testimonial:
      "Flytics transformed our supply chain visibility from a backward-looking exercise into a predictive competitive advantage.",
  },
  {
    id: "national-utility-grid-analytics",
    slug: "national-utility-grid-analytics",
    title: "Smart Meter Analytics & Outage Prediction for Energy Utility",
    client: "Leading Regional Power & Gas Utility",
    industry: "Utilities",
    challenge:
      "Ingesting 20M+ smart meter events daily overwhelmed legacy Oracle databases, preventing operational teams from detecting grid stress before outages occurred.",
    solution:
      "Implemented a high-throughput streaming architecture on Oracle Cloud Infrastructure (OCI) with Autonomous Database and Databricks streaming for predictive grid asset maintenance.",
    results: [
      "28% reduction in unplanned customer outages within 6 months",
      "Over 20M daily IoT events ingested and analyzed with sub-minute latency",
      "55% faster submission of regulatory reliability compliance reports",
      "99.99% system availability during extreme weather events",
    ],
    testimonial:
      "The predictive algorithms implemented by Flytics helped our dispatchers prevent three major substation failures during peak summer heatwaves.",
  },
  {
    id: "pharma-cloud-data-migration",
    slug: "pharma-cloud-data-migration",
    title: "Zero-Downtime Legacy Oracle to Databricks Migration",
    client: "Global Life Sciences Manufacturer",
    industry: "Pharma & Life Sciences",
    challenge:
      "Over 12 years of clinical trial data locked in aging on-premise Oracle Exadata systems with escalating licensing costs and compliance validation bottlenecks.",
    solution:
      "Designed and executed an automated migration framework with real-time replication, zero-downtime cutover, and automated 21 CFR Part 11 validation audit trails.",
    results: [
      "48% reduction in total cost of ownership (TCO) over 3 years",
      "Zero data loss across 85TB of clinical research datasets",
      "3.5x acceleration in cohort identification queries for clinical teams",
      "Full regulatory audit trail and automated lineage compliance",
    ],
    testimonial:
      "Executing a validated pharmaceutical data migration without a single minute of unexpected downtime was a monumental achievement by Flytics.",
  },
  {
    id: "smart-factory-iot-modernisation",
    slug: "smart-factory-iot-modernisation",
    title: "Connected Factory OEE & Predictive Maintenance",
    client: "Precision Industrial Equipment Manufacturer",
    industry: "Manufacturing",
    challenge:
      "Unplanned machine downtime cost \$120,000 per hour on primary assembly lines with sensor telemetry siloed in isolated plant PLCs.",
    solution:
      "Constructed an edge-to-cloud telemetry pipeline ingesting SCADA telemetry into a Databricks Lakehouse with anomaly detection algorithms predicting tool degradation.",
    results: [
      "34% reduction in unscheduled machine downtime",
      "14% overall improvement in Overall Equipment Effectiveness (OEE)",
      "\$2.4M saved in catastrophic equipment failure prevention",
      "Real-time operator dashboards deployed across 6 global plants",
    ],
  },
];
