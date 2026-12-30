import type { Solution } from "@/types/content";

/** Shared content for the homepage, service listings and detail pages. */
export const solutions: Solution[] = [
  {
    id: "data-engineering",
    category: "Solution",
    slug: "data-engineering",
    title: "Data Engineering",
    tagline: "Simplify your data architecture",
    homepageSummary: "Unify data from all your systems for faster, accurate reporting.",
    description:
      "We work with your data owners to identify where your data comes from, how much you collect, and how teams use it. Our engineers then design automated pipelines that bring data into a shared warehouse or data lake.",
    icon: "Database",
    contactLabel: "Talk to a Data Engineering Expert",
    features: [
      {
        title: "Data consulting",
        description: "Map your data sources and design data marts for individual teams.",
      },
      {
        title: "Pipeline development",
        description: "Automate the flow of data from business applications into your warehouse or lake.",
      },
      {
        title: "Migration and maintenance",
        description: "Move existing data processing to the cloud and keep data flowing reliably.",
      },
    ],
    outcomes: [],
  },
  {
    id: "analytics-business-intelligence",
    category: "Solution",
    slug: "analytics-business-intelligence",
    title: "Analytics & Business Intelligence",
    tagline: "See what’s driving business performance",
    homepageSummary: "Track business performance with interactive dashboards and clear, actionable reports.",
    description:
      "We help teams choose the right measures, set benchmarks, and turn business data into dashboards they can explore. Teams can compare results across periods, investigate changes, and identify where performance needs attention.",
    icon: "BarChart3",
    contactLabel: "Talk to an Analytics Expert",
    features: [
      {
        title: "Analytics consulting",
        description: "Define business KPIs, select reporting tools, and plan upgrades.",
      },
      {
        title: "Dashboard development",
        description: "Prepare data for analysis and build interactive reports around your team’s priorities.",
      },
      {
        title: "BI support",
        description: "Help teams with everyday reporting and adapt dashboards as business needs change. Pay only for the hours of support you use.",
      },
    ],
    outcomes: [],
  },
  {
    id: "data-integration",
    category: "Solution",
    slug: "data-integration",
    title: "Data Integration",
    tagline: "Automate the flow of information across your business",
    homepageSummary: "Connect your applications and devices for automated, seamless data flow.",
    description:
      "We review how your applications, IoT devices, and other data sources exchange information. We then design connections that help teams share records and automate routine tasks across departments.",
    icon: "Network",
    contactLabel: "Talk to an Integration Expert",
    features: [
      {
        title: "Integration consulting",
        description: "Review existing systems and choose a platform that fits your workflows.",
      },
      {
        title: "Design and implementation",
        description: "Connect systems, automate data transfers, and test that information reaches the right teams.",
      },
      {
        title: "Ongoing support",
        description: "Resolve transfer issues and update connections as applications change. Pay only for the hours of support you use.",
      },
    ],
    outcomes: [],
  },
  {
    id: "machine-learning-ai",
    category: "Solution",
    slug: "machine-learning-ai",
    title: "Artificial Intelligence & Machine Learning",
    tagline: "Build AI models around your business decisions",
    homepageSummary: "Forecast demand, detect fraud and automate routine tasks with AI.",
    description:
      "We work with your teams to define the problem, review relevant examples, and build a model around the decision they need to make. As new data becomes available, we refine the model to keep it useful in day-to-day operations.",
    icon: "Cpu",
    contactLabel: "Talk to an AI Expert",
    features: [
      {
        title: "AI consulting",
        description: "Identify the business problem and agree on what a useful result looks like.",
      },
      {
        title: "Model development",
        description: "Build and test models that support predictions and automate routine decisions.",
      },
      {
        title: "Model refinement",
        description: "Use current data to improve performance and adapt models to changing business needs.",
      },
    ],
    outcomes: [],
  },
  {
    category: "Service",
    id: "supply-chain-risk-assessment",
    slug: "supply-chain-risk-assessment",
    title: "Supply Chain Risk Assessment",
    tagline: "Earlier disruption alerts and clearer business impact",
    homepageSummary: "Identify at-risk suppliers, products and orders before disruptions hit your business.",
    description:
      "We build AI-powered risk monitoring on Databricks that connects external events with supplier, inventory and order data. Supply chain teams can identify which products, customers and revenue are exposed and prioritize their response.",
    icon: "ShieldAlert",
    contactLabel: "Talk to a Supply Chain Expert",
    features: [
      {
        title: "Disruption monitoring",
        description: "Use AI to classify disruption alerts from news feeds and risk data providers.",
      },
      {
        title: "Supplier risk scoring",
        description: "Score supplier risk and map affected products using bills of materials.",
      },
      {
        title: "Revenue impact assessment",
        description: "Estimate revenue exposure using inventory levels and open orders.",
      },
      {
        title: "Executive briefings and conversational analytics",
        description: "Automate executive briefings and let teams ask questions about disruptions.",
      },
    ],
    outcomes: [],
  },
  {
    id: "etl-to-cloud-migration",
    category: "Service",
    slug: "etl-to-cloud-migration",
    title: "ETL to Cloud Migration",
    tagline: "AI-powered migration for legacy ETL workflows",
    homepageSummary: "Move legacy ETL workflows to the cloud faster with AI-powered migration tools.",
    description:
      "We help teams migrate legacy ETL workflows to cloud-based data platforms. Our migration tools combine AI with conversion rules to translate existing transformations into Spark SQL or PySpark, for example, within your Databricks workspace.",
    icon: "FileCode",
    contactLabel: "Talk to a Cloud Expert",
    features: [
      {
        title: "ETL conversion",
        description: "Convert individual queries or batches of transformations to Spark SQL or PySpark.",
      },
      {
        title: "Oracle Data Integrator connectivity",
        description: "Import SQL directly from Oracle Data Integrator (ODI) without manual exports.",
      },
      {
        title: "Complex SQL conversion",
        description: "Translate common table expressions, window functions and user-defined functions.",
      },
      {
        title: "Databricks notebook output",
        description: "Review and run converted workloads in Databricks notebooks.",
      },
    ],
    outcomes: [],
  },
];

export const solutionOfferings = solutions.filter((offering) => offering.category === "Solution");
export const serviceOfferings = solutions.filter((offering) => offering.category === "Service");
