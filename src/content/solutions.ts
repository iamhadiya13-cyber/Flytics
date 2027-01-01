import type { Solution } from "@/types/content";

/** Shared content for the homepage, offering directories, navigation and detail pages. */
export const solutions: Solution[] = [
  {
    id: "data-engineering",
    category: "Service",
    slug: "data-engineering",
    title: "Data Engineering",
    tagline: "One Trusted Source for All Your Business Data",
    homepageSummary: "Unify data from all your systems for faster, accurate reporting.",
    overview: {
      linkLabel: "Explore Data Engineering",
    },
    description:
      "Unify data from all your systems for faster, reliable reporting, with every team working from the same numbers. We assess your sources, bring them together and keep data flowing, so your people spend less time chasing figures and more time making decisions.",
    icon: "Database",
    contactLabel: "Talk to a Data Engineering Expert",
    contactPrompt: "Ready to trust the numbers in your reports?",
    features: [
      {
        title: "Data Source Assessment",
        icon: "DatabaseZap",
        description: "Review your data sources, find what's slowing your reports and decide what to fix first.",
      },
      {
        title: "Data Architecture Planning",
        icon: "DraftingCompass",
        description: "Plan how to organize your data around your budget and each team's reporting needs.",
      },
      {
        title: "Data Unification & Cloud Migration",
        icon: "CloudUpload",
        description: "Bring data from all your systems into one place and move existing processes to the cloud.",
      },
      {
        title: "Data Performance Optimization",
        icon: "Gauge",
        description: "Fix slow or failing data updates and reduce unused cloud capacity.",
      },
      {
        title: "Managed Data Services",
        icon: "DatabaseBackup",
        description: "Keep your data flowing with ongoing monitoring, fixes and new source connections.",
      },
    ],
    outcomes: [],
  },
  {
    id: "analytics-business-intelligence",
    category: "Service",
    slug: "analytics-business-intelligence",
    title: "Analytics & Business Intelligence",
    tagline: "See What Changed, Why and Where to Act",
    homepageSummary: "Track business performance with interactive dashboards and clear, actionable reports.",
    overview: {
      linkLabel: "Explore Analytics & Business Intelligence",
    },
    description:
      "Track business performance with interactive dashboards and clear, actionable reports. We help you agree on the measures that matter, so your teams can see what changed, understand why and act quickly, all from the same trusted view of the business.",
    icon: "BarChart3",
    contactLabel: "Talk to an Analytics Expert",
    contactPrompt: "Ready to bring the same numbers to every meeting?",
    features: [
      {
        title: "Reporting Assessment",
        icon: "ClipboardCheck",
        description: "Review your reports and find where figures are missing, repeated or don't match.",
      },
      {
        title: "Performance Tracking Strategy",
        icon: "Target",
        description: "Agree on the goals to track and choose the right reporting tools.",
      },
      {
        title: "Dashboard Design & Creation",
        icon: "PanelsTopLeft",
        description: "Get automatically updated dashboards for leaders and frontline teams.",
      },
      {
        title: "Dashboard Performance Optimization",
        icon: "Timer",
        description: "Speed up slow dashboards, remove duplicate reports and make them easier to use.",
      },
      {
        title: "Managed Reporting Services",
        icon: "Files",
        description: "Get help with report requests, fixes and new pages. Pay only for the support hours you use.",
      },
    ],
    outcomes: [],
  },
  {
    id: "data-integration",
    category: "Service",
    slug: "data-integration",
    title: "Data Integration",
    tagline: "Your Systems, Working Together",
    homepageSummary: "Connect your applications and devices for automated, seamless data flow.",
    overview: {
      linkLabel: "Explore Data Integration",
    },
    description:
      "Connect your applications and devices for automated, seamless data flow. We find where information gets stuck or entered twice, then link your systems so records move on their own and your teams can spend their time on higher-value work.",
    icon: "Network",
    contactLabel: "Talk to an Integration Expert",
    contactPrompt: "Ready to stop entering the same data twice?",
    features: [
      {
        title: "System Connectivity Assessment",
        icon: "Cable",
        description: "Find where information gets stuck or entered twice, and what to connect first.",
      },
      {
        title: "Integration Planning",
        icon: "Route",
        description: "Decide what to connect first, making the most of your current tools.",
      },
      {
        title: "System Connection & Automation",
        icon: "Plug",
        description: "Connect your business systems and test them with real records before launch.",
      },
      {
        title: "Integration Performance Optimization",
        icon: "SlidersHorizontal",
        description: "Fix slow or failing transfers, remove manual workarounds and prepare for growth.",
      },
      {
        title: "Managed Integration Services",
        icon: "ServerCog",
        description: "Keep systems connected with ongoing monitoring and updates. Pay only for the support hours you use.",
      },
    ],
    outcomes: [],
  },
  {
    id: "machine-learning-ai",
    category: "Service",
    slug: "artificial-intelligence-machine-learning",
    title: "Artificial Intelligence & Machine Learning",
    tagline: "AI That Works in Your Daily Business",
    homepageSummary: "Forecast demand, detect fraud and automate routine tasks with AI.",
    overview: {
      linkLabel: "Explore Artificial Intelligence & Machine Learning",
    },
    description:
      "Forecast demand, detect fraud and automate routine tasks with AI. We help you choose the opportunities worth pursuing, test them on your own data and bring what works into daily use, so your teams can make timely, informed decisions.",
    icon: "Cpu",
    contactLabel: "Talk to an AI Expert",
    contactPrompt: "Ready to put AI to work on decisions that matter?",
    features: [
      {
        title: "AI Opportunity Assessment",
        icon: "Lightbulb",
        description: "Find where AI can add value and whether your data is ready.",
      },
      {
        title: "AI Strategy Planning",
        icon: "BrainCircuit",
        description: "Rank opportunities, define success and decide whether to build or buy.",
      },
      {
        title: "AI Solution Creation & Rollout",
        icon: "Rocket",
        description: "Test on your own data, then launch AI in the tools your teams already use.",
      },
      {
        title: "AI Accuracy Optimization",
        icon: "Crosshair",
        description: "Refresh your AI with current data so it keeps pace with your business.",
      },
      {
        title: "Managed AI Services",
        icon: "Bot",
        description: "We monitor accuracy and usage, retrain when results slip and report progress against your goals.",
      },
    ],
    outcomes: [],
  },
  {
    category: "Solution",
    id: "supply-chain-risk-assessment",
    slug: "supply-chain-risk-assessment",
    title: "Supply Chain Risk Assessment",
    tagline: "Spot Disruptions Early and Know What's at Stake",
    homepageSummary: "Identify at-risk suppliers, products and orders before disruptions hit your business.",
    overview: {
      description: "Our AI-powered monitoring on cloud platforms connects external events with your supplier, inventory and order data, showing which products, customers and revenue are exposed so you can act on priorities first.",
      linkLabel: "Explore Supply Chain Risk Assessment",
    },
    description:
      "Our AI-powered risk monitoring on cloud platforms connects world events with your supplier, inventory and order data, so you can see which products, customers and revenue are at risk.",
    icon: "ShieldAlert",
    contactLabel: "Talk to a Supply Chain Expert",
    contactPrompt: "Ready to get ahead of supply chain risk?",
    features: [
      {
        title: "Disruption Monitoring",
        icon: "Radio",
        overviewTitle: "Disruption monitoring",
        description: "Track news and risk data with AI that sorts alerts, so your team sees what matters.",
      },
      {
        title: "Supplier Risk Scoring",
        icon: "ShieldCheck",
        overviewTitle: "Supplier risk scoring",
        description: "Score supplier risk and trace affected products through bills of materials.",
      },
      {
        title: "Revenue Impact Assessment",
        icon: "ChartNoAxesColumn",
        overviewTitle: "Revenue impact assessment",
        description: "Estimate revenue at risk using inventory levels and open orders.",
      },
      {
        title: "Executive Briefings & Disruption Insights",
        icon: "Presentation",
        description: "Keep leaders updated automatically and let teams ask about disruptions in everyday language.",
      },
    ],
    outcomes: [],
  },
  {
    id: "etl-to-cloud-migration",
    category: "Solution",
    slug: "etl-to-cloud-migration",
    title: "ETL to Cloud Migration",
    tagline: "Move Legacy ETL to the Cloud Faster",
    homepageSummary: "Move legacy ETL workflows to the cloud faster with AI-powered migration tools.",
    overview: {
      description: "Our migration tools combine AI with conversion rules to translate your legacy ETL logic into cloud-compatible code, ready to run on your preferred cloud platform.",
      linkLabel: "Explore ETL to Cloud Migration",
    },
    description:
      "Our migration tools combine AI with conversion rules to translate your Legacy ETL logic into cloud-compatible code within your preferred cloud platform.",
    icon: "FileCode",
    contactLabel: "Talk to a Cloud Expert",
    contactPrompt: "Ready to modernize your legacy ETL?",
    features: [
      {
        title: "Automated Workflow Conversion",
        icon: "Repeat2",
        description: "Convert single queries or whole batches into cloud-compatible code.",
      },
      {
        title: "Legacy ETL Connectivity",
        icon: "Link2",
        overviewTitle: "Legacy ETL connectivity",
        description: "Connect to legacy ETL systems and import existing workflows directly, reducing manual effort.",
      },
      {
        title: "Complex Logic Conversion",
        icon: "FileCode",
        overviewTitle: "AI-Powered Logic conversion",
        description: "Handle advanced queries and custom functions with less manual effort.",
      },
      {
        title: "Databricks-Ready Output",
        icon: "NotebookTabs",
        overviewTitle: "Cloud-Ready Output",
        description: "Review and test converted work in cloud notebooks before going live.",
      },
    ],
    outcomes: [],
  },
];

export const solutionOfferings = solutions.filter((offering) => offering.category === "Solution");
export const serviceOfferings = solutions.filter((offering) => offering.category === "Service");

export function getOfferingPath({ category, slug }: Pick<Solution, "category" | "slug">) {
  return `/${category === "Service" ? "services" : "solutions"}/${slug}`;
}
