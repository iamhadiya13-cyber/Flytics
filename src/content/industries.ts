import type { Industry } from "@/types/content";

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    title: "Manufacturing",
    icon: "Factory",
    description: "Unify production, finance and workforce data to reduce delays and improve efficiency.",
    challenge: "Production, finance, and HR teams often work from separate systems. When records differ, teams spend time reconciling reports instead of finding the cause of delays.",
    useCases: [
      { title: "Integrated data warehouse", description: "Bring finance, supply chain, customer, and planning records into one warehouse for manufacturing teams." },
      { title: "HR data integration", description: "Centralize employee records from HR systems so HR teams can share consistent data across systems." },
      { title: "Forecast and tax automation", description: "Speed up forecast imports and automate monthly tax calculations for operations teams." },
    ],
  },
  {
    slug: "retail-cpg",
    title: "Retail & FMCG",
    icon: "ShoppingCart",
    description: "Connect inventory, shipment and sales data to reduce stockouts and deliver on time.",
    challenge: "When inventory updates arrive after dispatch, teams have to plan shipments using outdated stock levels. Late reports can hide shortages until orders are due.",
    useCases: [
      { title: "Early shipment reporting", description: "Schedule warehouse loads so food distributors have reports ready earlier in the working day." },
      { title: "Inventory monitoring", description: "Combine sales and inventory data to identify products at risk of selling out." },
      { title: "Financial reporting checks", description: "Validate financial indicators and connect new data sources across logistics and manufacturing operations." },
    ],
  },
  {
    slug: "financial-services",
    title: "Financial Services",
    icon: "Landmark",
    description: "Upgrade banking databases and automate guarantee and claim checks to reduce manual errors.",
    challenge: "Credit teams need to verify claims and approvals against accurate records. Manual checks slow reviews, especially when teams are moving data between banking systems.",
    useCases: [
      { title: "Core banking migration", description: "Redesign core banking databases and reconcile records between the old and new systems." },
      { title: "Claims automation", description: "Route claims for review and automate approval checks and financial validations." },
      { title: "Audit processing", description: "Improve audit processing so teams can review transactions sooner." },
    ],
  },
  {
    slug: "hospitality-real-estate",
    title: "Hospitality",
    icon: "Building2",
    description: "Unify reservation, property and finance data to track occupancy and grow revenue.",
    challenge: "After an acquisition, hotel teams may run the same processes in separate cloud systems. Separate booking and finance records can also make it difficult to compare performance across properties.",
    useCases: [
      { title: "Cloud consolidation", description: "Consolidate cloud environments after a hotel acquisition and optimize scheduled jobs." },
      { title: "Property performance reporting", description: "Bring reservation and revenue data together to compare occupancy across properties." },
    ],
  },
  {
    slug: "utilities",
    title: "Utilities",
    icon: "Zap",
    description: "Turn meter and asset data into demand forecasts and smarter maintenance plans.",
    challenge: "Utilities collect large volumes of meter readings and equipment data. Operators need to distinguish normal demand changes from signs of a fault before service is interrupted.",
    useCases: [
      { title: "Outage prediction", description: "Analyze smart meter readings to spot unusual usage and predict outages." },
      { title: "Demand forecasting", description: "Forecast demand to help operators balance loads across the network." },
      { title: "Maintenance planning", description: "Schedule maintenance based on equipment condition and performance." },
    ],
  },
  {
    slug: "events-management",
    title: "Events Management",
    icon: "CalendarDays",
    description: "Connect event sales and order data for consistent reporting as your systems evolve.",
    challenge: "When events teams upgrade sales or order systems, differences in reporting fields can interrupt familiar reports and make sales figures hard to compare.",
    useCases: [
      { title: "Sales data integration", description: "Map new sales and order records to existing reporting fields." },
      { title: "Reporting continuity", description: "Compare old and new report outputs before a system upgrade goes live." },
    ],
  },
];
