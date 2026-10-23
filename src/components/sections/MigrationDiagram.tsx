"use client";

import { motion } from "motion/react";
import FadeUp from "@/components/motion/FadeUp";
import SectionHeader from "@/components/ui/SectionHeader";
import { EASE_OUT } from "@/lib/motion";

const stages = [
  {
    tag: "Layer 01",
    title: "Bronze",
    sub: "Raw ingestion",
    text: "Raw Oracle Database, ERP, and CRM transactional data ingested via GoldenGate real-time CDC or batch into Databricks Delta Lake storage.",
    items: ["Oracle Database, ERP and CRM sources", "GoldenGate real-time CDC or batch", "Databricks Delta Lake storage"],
    color: "#C9803A",
  },
  {
    tag: "Layer 02",
    title: "Silver",
    sub: "Cleaned and conformed",
    text: "Data filtered, joined, transformed, and governed via Databricks Unity Catalog for single-source-of-truth operational reporting.",
    items: ["Filtered, joined and transformed", "Governed with Unity Catalog", "Single source of truth"],
    color: "#72A6D9",
  },
  {
    tag: "Layer 03",
    title: "Gold",
    sub: "Business aggregates",
    text: "High-performance aggregated tables optimized for machine learning models, executive analytics, and Oracle Analytics Cloud.",
    items: ["Aggregated, high-performance tables", "Machine learning models", "Executive analytics in Oracle Analytics Cloud"],
    color: "#F99F33",
  },
];

/** Horizontal path with a drawn line, open text columns, no boxes. */
export default function MigrationDiagram() {
  return (
    <section className="bg-[#F7FAFD] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Data pipeline architecture"
          title="Bronze, Silver, Gold: the medallion path"
          description="Every pipeline we build moves data through three governed layers, from raw ingestion to business-ready tables."
        />

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <svg
            className="absolute left-0 top-[11px] hidden h-1 w-full lg:block"
            viewBox="0 0 100 1"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="0" y1="0.5" x2="100" y2="0.5" stroke="rgba(11,31,58,.15)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <motion.line
              x1="0"
              y1="0.5"
              x2="100"
              y2="0.5"
              stroke="#F99F33"
              strokeWidth="2"
              strokeDasharray="6 8"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 2.2, ease: EASE_OUT }}
            />
          </svg>

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
            {stages.map((s, i) => (
              <FadeUp key={s.title} delay={i * 0.15}>
                <span
                  className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#F7FAFD]"
                  aria-hidden="true"
                >
                  <span className="h-3.5 w-3.5 rounded-full" style={{ background: s.color }} />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: s.color === "#72A6D9" ? "#2F6199" : s.color === "#F99F33" ? "#E5871A" : s.color }}>
                  {s.tag}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-sora)] text-2xl font-bold text-[#0B1F3A]">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#2F6199]">{s.sub}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5B6B80]">{s.text}</p>
                <ul className="mt-5 space-y-2 border-t border-[#0B1F3A]/12 pt-4 text-sm text-[#0B1F3A]">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2.5">
                      <span className="h-px w-4 bg-[#F99F33]" />
                      {it}
                    </li>
                  ))}
                </ul>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

