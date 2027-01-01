import type { CaseStudy } from "@/types/content";

export const caseStudies: CaseStudy[] = [
  {
    id: "overnight-pipeline-reliability",
    slug: "overnight-pipeline-reliability",
    industry: "Manufacturing",
    title: "Making overnight data pipelines more reliable",
    challenge: "When overnight jobs ran at the same time, they competed for resources and failed often enough to require regular monitoring. The monthly tax run also needed manual work.",
    solution: "Flytics split large tables into smaller partitions so jobs read only what they needed, reworked slow load plans and automated the monthly tax run.",
    results: [
      "Overnight loads ran faster and needed less monitoring.",
      "The recurring tax calculation took less manual effort.",
    ],
  },
  {
    id: "shared-operational-data-warehouse",
    slug: "shared-operational-data-warehouse",
    industry: "Manufacturing",
    title: "Bringing finance, supply chain and planning into one warehouse",
    challenge: "Budget figures and actual spending lived in separate systems, alongside separate data for supply chain and customer operations. Comparing them took work across several applications.",
    solution: "Flytics built a shared warehouse with common reporting models and retained source history for audit and reprocessing.",
    results: [
      "Teams could track performance across functions from shared dashboards.",
      "Finance could compare budgets with actual results using the same reporting model.",
    ],
  },
  {
    id: "automated-employee-data-feeds",
    slug: "automated-employee-data-feeds",
    industry: "Manufacturing",
    title: "Automating employee data feeds for account provisioning",
    challenge: "Account provisioning and single sign-on depended on employee records delivered through a separate workflow.",
    solution: "Flytics automated employee data extraction through an API, centralised the records in the corporate warehouse, and checked each load for duplicates and incomplete data.",
    results: [
      "IT received daily updates for new, changed and terminated accounts.",
      "Automated checks reduced manual handling of employee records.",
    ],
  },
  {
    id: "unified-erp-crm-reporting",
    slug: "unified-erp-crm-reporting",
    industry: "Manufacturing",
    title: "Unifying ERP and CRM reporting across business units",
    challenge: "Business units used inconsistent ERP data and kept customer and sales information in a separate CRM system.",
    solution: "Flytics standardised ERP records in a shared warehouse, built models for finance, inventory and sales, and connected CRM data through an automated API feed.",
    results: [
      "Teams could report on CRM and ERP data together.",
      "The shared data supported sales forecasting and customer segmentation.",
    ],
  },
  {
    id: "global-cpg-supply-chain",
    slug: "global-cpg-supply-chain",
    industry: "Retail & FMCG",
    title: "Getting inventory and purchasing reports ready earlier",
    challenge: "Long overnight warehouse loads delayed inventory, purchasing and sales reports. A report spanning inventory, sales and finance was also slow to run.",
    solution: "Flytics partitioned large inventory tables, tuned slow sales and receivables jobs, and rebuilt the combined report using summary tables. The team checked the new results against the detailed records.",
    results: [
      "Inventory and purchasing reports became available earlier in the day.",
      "The combined report ran substantially faster, helping teams review stock and order backlogs sooner.",
    ],
  },
  {
    id: "finance-kpi-validation",
    slug: "finance-kpi-validation",
    industry: "Retail & FMCG",
    title: "Improving finance KPI accuracy and analytics reliability",
    challenge: "Finance dashboards needed their calculations checked against a new data model. The analytics team also needed better visibility into report usage and a more resilient platform.",
    solution: "Flytics reconciled finance KPIs against source data, integrated new data sources, and set up usage monitoring. It also upgraded the analytics platform and configured high availability.",
    results: [
      "Finance dashboards reflected validated KPI calculations.",
      "The analytics team could monitor usage and maintain reporting during infrastructure changes.",
    ],
  },
  {
    id: "core-database-modernisation",
    slug: "core-database-modernisation",
    industry: "Financial Services",
    title: "Modernising a core database and automating manual checks",
    challenge: "A legacy database used separate regional schemas, while claims and financial checks required manual review. Audit jobs were becoming slower as transaction volumes grew.",
    solution: "Flytics consolidated the schemas, migrated data into a redesigned database, and automated routine approvals and validations. It also optimised audit queries and checked migrated records for accuracy.",
    results: [
      "Routine claims and financial checks required less manual work.",
      "Audit processing ran faster and teams maintained consistent business rules across regions.",
    ],
  },
  {
    id: "cloud-environment-consolidation",
    slug: "cloud-environment-consolidation",
    industry: "Hospitality",
    title: "Consolidating cloud environments and stabilising nightly jobs",
    challenge: "Analytics environments ran separately from the main cloud estate, and unreliable overnight jobs disrupted data refreshes.",
    solution: "Flytics consolidated the development, test and production environments, validated system connections and data feeds, and tuned failed or slow scheduled jobs.",
    results: [
      "Nightly jobs failed less often after the move.",
      "The team could monitor its analytics environments centrally.",
    ],
  },
  {
    id: "sales-and-leasing-reporting",
    slug: "sales-and-leasing-reporting",
    industry: "Hospitality",
    title: "Combining sales, leasing and rent data for reporting",
    challenge: "Sales teams tracked leads in one application, while property teams recorded leases and rent in another. Preparing a report on the full leasing process meant reconciling those records by hand.",
    solution: "Flytics brought sales and property records into a single reporting model, matched related records across the two sources, and automated daily updates with error handling.",
    results: [
      "Teams could report on revenue, sales activity and renewals from a shared model.",
      "Automated refreshes reduced manual data preparation.",
    ],
  },
  {
    id: "events-sales-reporting",
    slug: "events-sales-reporting",
    industry: "Events Management",
    title: "Keeping sales reports consistent through a systems upgrade",
    challenge: "Order, product and customer records moved to a new sales system while the existing reporting warehouse still needed to support daily operations.",
    solution: "Flytics remapped the new feeds into the existing reporting model, replaced incompatible integration steps during the upgrade, and ran regression checks before rollout.",
    results: [
      "Teams continued using their existing sales reports through the transition.",
      "Updated integration jobs reduced manual intervention.",
    ],
  },
];
