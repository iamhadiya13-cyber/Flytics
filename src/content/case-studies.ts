import type { CaseStudy } from "@/types/content";

export const caseStudies: CaseStudy[] = [
  {
    id: "global-cpg-supply-chain",
    slug: "global-cpg-supply-chain",
    industry: "Retail & FMCG",
    title: "Earlier inventory reporting",
    challenge: "Overnight data loads delayed inventory reports needed for purchasing decisions.",
    solution: "We reviewed dependencies, simplified the slowest processing steps and checked the revised reports against source records.",
    results: [
      "Teams received inventory information earlier in the day.",
      "Purchasing teams could review shortages sooner.",
    ],
  },
  {
    id: "national-utility-grid-analytics",
    slug: "national-utility-grid-analytics",
    industry: "Utilities",
    title: "Monitoring demand and outage risks",
    challenge: "Operators needed to recognize unusual patterns in meter readings.",
    solution: "We organized readings by time and service area and compared demand with historical patterns.",
    results: [
      "Operators could investigate unusual readings sooner.",
      "Teams gained a clearer view of changes in demand.",
    ],
  },
  {
    id: "smart-factory-iot-modernisation",
    slug: "smart-factory-iot-modernisation",
    industry: "Manufacturing",
    title: "Planning equipment maintenance",
    challenge: "Separate equipment records made it difficult to compare performance across production lines.",
    solution: "We combined equipment readings with maintenance history and highlighted changes in operating conditions.",
    results: [
      "Teams could prioritize inspections.",
      "Managers could compare performance across lines.",
    ],
  },
  {
    id: "events-sales-reporting",
    slug: "events-sales-reporting",
    industry: "Events Management",
    title: "Maintaining sales reports during a system upgrade",
    challenge: "A change in order management software could disrupt established reports.",
    solution: "We mapped the new records to existing reporting fields and compared results before rollout.",
    results: [
      "Teams continued using familiar reports.",
      "The transition required fewer reporting changes.",
    ],
  },
];
