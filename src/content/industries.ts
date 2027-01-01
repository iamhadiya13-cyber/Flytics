import type { Industry } from "@/types/content";

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    title: "Manufacturing",
    icon: "Factory",
    description: "Unify production, finance and workforce data to reduce delays and improve efficiency.",
    challenge: "When production, finance and workforce teams work from different numbers, decisions wait and costs build up. We bring your data together so teams can spot problems early, reduce delays and improve production efficiency.",
    profile: {
      tagline: "Produce Smarter. Decide Faster. Protect Margins.",
      headline: "Connected Data. Fewer Delays. Stronger Margins.",
      introduction: "We unify production, finance and workforce data, so your teams can reduce delays, improve efficiency and make confident decisions on cost and output.",
      challenges: [
        { icon: "Unplug", challenge: "Disconnected systems", impact: "Teams see only part of the picture, so problems surface late." },
        { icon: "FileDiff", challenge: "Mismatched records", impact: "Time goes into checking figures instead of acting on them." },
        { icon: "Clock", challenge: "Slow reporting", impact: "Decisions on production and costs are made on outdated information." },
        { icon: "Keyboard", challenge: "Manual data entry", impact: "Errors creep in and skilled people lose hours to routine work." },
      ],
    },
    useCases: [
      { icon: "Layers", title: "One View of Your Business", description: "Connect production, finance and workforce data, so every team works from the same numbers." },
      { icon: "ChartNoAxesCombined", title: "Executive Insights", description: "Track output, costs and performance in clear dashboards, and act where it matters most." },
      { icon: "ShieldAlert", title: "Supplier Disruption & Mitigation", description: "Identify at-risk suppliers and orders early, and plan alternatives before production is affected." },
      { icon: "Wrench", title: "Preventive Maintenance Alerts", description: "Flag maintenance needs in advance to help reduce unplanned downtime." },
      { icon: "Calculator", title: "Business Forecasting & Tax Processing", description: "Plan demand and cash with greater confidence, and cut manual effort in tax processing." },
    ],
  },
  {
    slug: "retail-fmcg",
    title: "Retail & FMCG",
    icon: "ShoppingCart",
    description: "Connect inventory, shipment and sales data to reduce stockouts and deliver on time.",
    challenge: "When inventory updates arrive after dispatch, teams have to plan shipments using outdated stock levels. Late reports can hide shortages until orders are due.",
    useCases: [
      { icon: "Truck", title: "Early shipment reporting", description: "Schedule warehouse loads so food distributors have reports ready earlier in the working day." },
      { icon: "PackageSearch", title: "Inventory monitoring", description: "Combine sales and inventory data to identify products at risk of selling out." },
      { icon: "FileCheck2", title: "Financial reporting checks", description: "Validate financial indicators and connect new data sources across logistics and manufacturing operations." },
    ],
  },
  {
    slug: "financial-services",
    title: "Financial Services",
    icon: "Landmark",
    description: "Upgrade banking databases and automate guarantee and claim checks to reduce manual errors.",
    challenge: "Credit teams need to verify claims and approvals against accurate records. Manual checks slow reviews, especially when teams are moving data between banking systems.",
    useCases: [
      { icon: "Landmark", title: "Core banking migration", description: "Redesign core banking databases and reconcile records between the old and new systems." },
      { icon: "Workflow", title: "Claims automation", description: "Route claims for review and automate approval checks and financial validations." },
      { icon: "FileSearch", title: "Audit processing", description: "Improve audit processing so teams can review transactions sooner." },
    ],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    icon: "Building2",
    description: "Unify reservation, property and finance data to track occupancy and grow revenue.",
    challenge: "After an acquisition, hotel teams may run the same processes in separate cloud systems. Separate booking and finance records can also make it difficult to compare performance across properties.",
    useCases: [
      { icon: "Cloud", title: "Cloud consolidation", description: "Consolidate cloud environments after a hotel acquisition and optimize scheduled jobs." },
      { icon: "Building2", title: "Property performance reporting", description: "Bring reservation and revenue data together to compare occupancy across properties." },
    ],
  },
  {
    slug: "utilities",
    title: "Utilities",
    icon: "Zap",
    description: "Turn meter and asset data into demand forecasts and smarter maintenance plans.",
    challenge: "Utilities collect large volumes of meter readings and equipment data. Operators need to distinguish normal demand changes from signs of a fault before service is interrupted.",
    useCases: [
      { icon: "Zap", title: "Outage prediction", description: "Analyze smart meter readings to spot unusual usage and predict outages." },
      { icon: "TrendingUp", title: "Demand forecasting", description: "Forecast demand to help operators balance loads across the network." },
      { icon: "CalendarCog", title: "Maintenance planning", description: "Schedule maintenance based on equipment condition and performance." },
    ],
  },
  {
    slug: "events-management",
    title: "Events Management",
    icon: "CalendarDays",
    description: "Connect event sales and order data for consistent reporting as your systems evolve.",
    challenge: "When events teams upgrade sales or order systems, differences in reporting fields can interrupt familiar reports and make sales figures hard to compare.",
    useCases: [
      { icon: "ShoppingCart", title: "Sales data integration", description: "Map new sales and order records to existing reporting fields." },
      { icon: "GitCompareArrows", title: "Reporting continuity", description: "Compare old and new report outputs before a system upgrade goes live." },
    ],
  },
];
