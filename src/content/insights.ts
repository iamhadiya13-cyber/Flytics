import type { Article } from "@/types/content";

export const insights: Article[] = [
  {
    id: "migration-accuracy",
    slug: "migration-accuracy",
    title: "How to check data accuracy during a database migration",
    category: "Data migration",
    excerpt: "A matching record count tells you how much data moved. It cannot tell you whether the records still mean the same thing.",
    sections: [
      {
        title: "Agree on what must match",
        description: "Before moving data, ask report owners which totals and business rules matter. For an orders table, compare the number of open orders and their total value by month. Save the results alongside the cutoff time so both systems cover the same period.",
      },
      {
        title: "Check the records behind the totals",
        description: "Compare unique identifiers, missing values and duplicate keys. When combining sources, check whether different systems reuse the same identifiers. Two orders with the same number may belong to different accounts and need separate records.",
      },
      {
        title: "Test a business decision",
        description: "Run a familiar report in both systems. If an order appears as open in one and closed in the other, trace it back to the status mapping. Record the discrepancy, correct the rule and repeat the checks before switching users to the new system.",
      },
    ],
  },
  {
    id: "earlier-supply-chain-reports",
    slug: "earlier-supply-chain-reports",
    title: "How to get supply chain reports ready earlier in the day",
    category: "Supply chain",
    excerpt: "Start with the time a team needs to act, then work backward to find which data loads delay its report.",
    sections: [
      {
        title: "Find the decision deadline",
        description: "Ask purchasing teams when they place orders and which figures they need at that point. A report on stock shortages may need to arrive earlier than a monthly sales summary. Give each report a deadline based on its use.",
      },
      {
        title: "Trace the longest chain of tasks",
        description: "Compare task start and finish times across several runs. A slow task matters most when the report waits for it. If an inventory job repeatedly reads old transactions, test whether loading only changed records would reduce the wait.",
      },
      {
        title: "Check freshness as well as speed",
        description: "Compare stock totals against the source and test a late correction before changing the schedule. Show the last successful refresh time on the report so readers can tell whether it includes the latest transactions.",
      },
    ],
  },
  {
    id: "shared-data-warehouse",
    slug: "shared-data-warehouse",
    title: "How to combine business systems in one data warehouse",
    category: "Data engineering",
    excerpt: "A shared warehouse helps teams compare information across systems when they agree on how to match records and measure activity.",
    sections: [
      {
        title: "Start with one question",
        description: "Consider a team comparing planned spending with actual purchases. The plan may contain monthly totals while purchase records describe individual transactions. Choose a common reporting period and level of detail before joining the data.",
      },
      {
        title: "Map shared identifiers",
        description: "A department may have different codes in planning and accounting systems. Keep a mapping with an owner and effective dates. Flag unmatched codes for review so missing departments do not quietly disappear from reports.",
      },
      {
        title: "Keep the original records",
        description: "Retain source values and load timestamps alongside the transformed data. When a mapping changes, teams can reproduce an earlier report and rerun the affected records. Check totals against both source systems before publishing the comparison.",
      },
    ],
  },
];

export const allInsights: Article[] = [
  ...insights,
  {
    id: "migration-planning",
    slug: "oracle-to-databricks-migration-blueprint",
    category: "Data migration",
    title: "Planning a move from Oracle to Databricks",
    excerpt: "Start with a reporting workload whose results you can compare across platforms.",
    sections: [
      { title: "Choose a pilot", description: "List the source tables, scheduled jobs and reports that depend on them. Choose a report with a clear owner and a predictable refresh schedule so you can test the whole workflow." },
      { title: "Compare outputs", description: "Run both versions against the same source snapshot. Check totals, date handling and access permissions before changing the report connection." },
    ],
  },
  {
    id: "inventory-freshness",
    slug: "real-time-supply-chain-analytics-lakehouse",
    category: "Supply chain",
    title: "Choosing a refresh schedule for inventory data",
    excerpt: "The right refresh interval depends on how quickly teams can act on a change.",
    sections: [
      { title: "Identify time-sensitive decisions", description: "A warehouse team allocating stock to open orders may need updates throughout the day. A purchasing team reviewing weekly trends may only need a daily snapshot." },
      { title: "Account for late updates", description: "Test how the report handles a delayed shipment confirmation. Keep the event time separate from the arrival time so a late update changes the correct reporting period." },
    ],
  },
  {
    id: "meter-analysis",
    slug: "utility-grid-smart-meter-modernisation",
    category: "Data engineering",
    title: "Interpreting changes in smart meter readings",
    excerpt: "Before treating a change in demand as a warning, check the quality and timing of the readings.",
    sections: [
      { title: "Check for missing readings", description: "A gap in readings can reflect a communication failure. Flag missing intervals separately from zero consumption and compare nearby meters before drawing conclusions." },
      { title: "Compare similar periods", description: "Compare demand with the same time of day on comparable days. Review weather and scheduled maintenance alongside unusual readings to help operators decide what to investigate." },
    ],
  },
];
