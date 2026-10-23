import type { Industry } from "@/types/content";

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    title: "Manufacturing",
    description:
      "Drive operational excellence with connected factory analytics, predictive maintenance, and end-to-end supply chain visibility across your manufacturing operations.",
    icon: "Factory",
    painPoints: [
      "Siloed data across plant systems (MES, ERP, SCADA)",
      "Unplanned equipment downtime and maintenance costs",
      "Limited visibility into production quality metrics",
      "Inefficient raw material and inventory planning",
    ],
    useCases: [
      "Connected factory dashboards with real-time OEE tracking",
      "Predictive maintenance using sensor and IoT data",
      "Quality control analytics with automated defect detection",
      "Production planning optimisation with demand signals",
      "Supplier risk scoring and diversification analysis",
    ],
  },
  {
    slug: "pharma",
    title: "Pharma & Life Sciences",
    description:
      "Accelerate drug discovery, streamline clinical trials, and ensure regulatory compliance with advanced analytics and secure data platforms.",
    icon: "FlaskConical",
    painPoints: [
      "Lengthy and costly drug development cycles",
      "Complex regulatory compliance requirements (FDA, EMA)",
      "Data fragmentation across R&D, clinical, and commercial",
      "Manual adverse event reporting and pharmacovigilance",
    ],
    useCases: [
      "Clinical trial data harmonisation and analytics",
      "Real-world evidence (RWE) platforms",
      "Automated regulatory submission reporting",
      "Drug supply chain traceability and serialisation",
      "Commercial analytics for launch effectiveness",
    ],
  },
  {
    slug: "utilities",
    title: "Utilities",
    description:
      "Modernise grid operations, optimise asset performance, and improve customer experience with data-driven insights for energy, water, and gas utilities.",
    icon: "Zap",
    painPoints: [
      "Ageing infrastructure with limited digital monitoring",
      "High volume of smart meter data with no actionable insights",
      "Regulatory reporting burden and compliance risk",
      "Customer churn and difficulty personalising services",
    ],
    useCases: [
      "Smart meter data analytics at scale",
      "Predictive asset health and maintenance scheduling",
      "Energy demand forecasting and load balancing",
      "Customer 360 for personalised engagement",
      "Automated compliance and regulatory dashboards",
    ],
  },
  {
    slug: "retail-cpg",
    title: "Retail & CPG",
    description:
      "Unlock omnichannel insights, optimise inventory, and personalise customer experiences across your retail and consumer goods ecosystem.",
    icon: "ShoppingCart",
    painPoints: [
      "Disconnected online and offline customer journeys",
      "Excess inventory and stockout inefficiencies",
      "Lack of real-time pricing and promotion analytics",
      "Difficulty measuring marketing ROI across channels",
    ],
    useCases: [
      "Omnichannel customer analytics and segmentation",
      "Demand sensing and inventory optimisation",
      "Dynamic pricing and promotion effectiveness analysis",
      "Supply chain visibility from manufacturer to shelf",
      "Marketing mix modelling and attribution",
    ],
  },
];
