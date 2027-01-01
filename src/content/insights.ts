import type { Article } from "@/types/content";

export const insights: Article[] = [
  {
    id: "migration-accuracy",
    slug: "migration-accuracy",
    title: "How to validate a database migration beyond row counts",
    category: "Data migration",
    excerpt: "Matching row counts gives you a starting point. Validate business rules, relationships and reports before switching users to the new database.",
    sections: [
      {
        title: "Choose checks that reflect the business",
        description: "Capture a source snapshot with a clear cutoff. Compare record counts, unique keys and totals by period and status. A correct grand total can hide records assigned to the wrong account or reporting period.",
      },
      {
        title: "Check how records fit together",
        description: "Look for duplicate identifiers, unmatched parent records and values that changed during conversion. When consolidating regional schemas, trace sample records back to the original system to confirm that reused keys remain distinct.",
      },
      {
        title: "Rehearse with real reporting workflows",
        description: "Run a handful of familiar reports against both systems and trace discrepancies back to the source. Agree on how to handle exceptions and rerun the checks after corrections before switching report connections.",
      },
    ],
  },
  {
    id: "earlier-supply-chain-reports",
    slug: "earlier-supply-chain-reports",
    title: "How to get inventory reports ready earlier in the day",
    category: "Supply chain",
    excerpt: "Start with the time teams make purchasing or allocation decisions, then trace the data jobs that determine when the report is ready.",
    sections: [
      {
        title: "Set a deadline for each decision",
        description: "Ask buyers and warehouse teams when they need stock, open order and inbound shipment data. Use those decision times to set report deadlines and agree how recent each source needs to be.",
      },
      {
        title: "Find the jobs that delay publication",
        description: "Record when each job starts, how long it runs and which steps depend on it. Focus on the tasks that actually hold the report back. Test incremental loads for large tables and consider summary tables for reports that repeatedly calculate the same totals.",
      },
      {
        title: "Validate the faster run",
        description: "Compare report totals at the same cutoff before and after tuning. Test a late inventory adjustment and confirm that rerunning a job does not duplicate records. Show the last successful refresh time so readers know what the report includes.",
      },
    ],
  },
  {
    id: "shared-data-warehouse",
    slug: "shared-data-warehouse",
    title: "How to combine ERP and CRM data in one warehouse",
    category: "Data engineering",
    excerpt: "Agree on how customers, orders and sales opportunities relate before combining records from operational and sales systems.",
    sections: [
      {
        title: "Start with a reporting question",
        description: "Choose a view your teams need, such as orders and invoiced revenue by account. Agree on which system owns each measure and its level of detail before connecting it to individual sales opportunities.",
      },
      {
        title: "Map identifiers and keep exceptions visible",
        description: "Create a mapping between CRM accounts and ERP customer records. Allow for parent accounts with multiple billing entities. Put unmatched records in an exception list so teams can resolve them without dropping sales or invoices from the totals.",
      },
      {
        title: "Automate and reconcile each refresh",
        description: "Load new and changed records on an agreed schedule, keeping source identifiers and timestamps. Reconcile invoices to the ERP and pipeline figures to the CRM. Give report owners a clear place to check failures or request a correction.",
      },
    ],
  },
  {
    id: "reporting-through-source-changes",
    slug: "reporting-through-source-changes",
    title: "How to keep reports working when you replace a source system",
    category: "Data migration",
    excerpt: "Use the existing reports to define what the new source must supply and test the full data flow before cutover.",
    sections: [
      {
        title: "List the reports that depend on the source",
        description: "Identify the key dashboards, exports and scheduled reports. For each, record where its fields come from, how it handles missing values, and when it needs a refresh.",
      },
      {
        title: "Map business meaning across systems",
        description: "Check whether statuses, dates and identifiers mean the same thing in both systems. For example, decide which new status corresponds to an open order. Preserve the reporting fields teams already use when the definitions still apply.",
      },
      {
        title: "Compare outputs before switching feeds",
        description: "Run both feeds for a comparable period. Compare totals, check individual orders, and test cancellations and returns. Agree on acceptable differences with report owners and keep a way to return to the previous feed if checks fail.",
      },
    ],
  },
  {
    id: "overnight-pipeline-failures",
    slug: "overnight-pipeline-failures",
    title: "How to diagnose recurring failures in overnight data pipelines",
    category: "Data engineering",
    excerpt: "Compare failed runs with successful ones to see whether the bottleneck is in the data, job dependencies or shared infrastructure.",
    sections: [
      {
        title: "Trace failures across the schedule",
        description: "Start with the first failed task and note which jobs ran alongside it. Compare run times, resource use and error messages with successful runs to spot contention or inputs that regularly arrive late.",
      },
      {
        title: "Test one change at a time",
        description: "Stagger competing jobs when they overload the same resource. If a slow load scans a large amount of unchanged history, test a smaller read or an incremental load. Measure the effect on the whole schedule.",
      },
      {
        title: "Make retries safe and visible",
        description: "Use a run identifier or a checkpoint to distinguish partially loaded data from completed work. Test that a retry leaves one correct set of records. Alert the team when a missed run makes a report stale.",
      },
    ],
  },
  {
    id: "finance-kpi-validation",
    slug: "finance-kpi-validation",
    title: "How to verify finance KPIs before a reporting go-live",
    category: "Data engineering",
    excerpt: "Write down each KPI definition and reconcile a few reporting periods before promoting a finance dashboard.",
    sections: [
      {
        title: "Record the rules behind each number",
        description: "Agree with finance on which accounts, posting dates and statuses count toward each measure. Confirm how the dashboard should handle currency, reversals and late adjustments.",
      },
      {
        title: "Reconcile at more than one level",
        description: "Compare dashboard totals with the approved source by period and business unit. Then trace a sample of individual transactions through the model so unrelated differences cannot cancel each other out.",
      },
      {
        title: "Keep the checks after launch",
        description: "Document accepted exceptions and have a finance owner sign off on the definitions. Keep reconciliation checks in the refresh process so rule changes and new data sources can be reviewed before they affect published figures.",
      },
    ],
  },
];
