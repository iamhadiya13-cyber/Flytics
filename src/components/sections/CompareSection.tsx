import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/motion/FadeUp";

const rows = [
  {
    area: "Data Processing",
    traditional: "Traditional batch ETL scripts cause slow nightly updates.",
    flytics: "We use Databricks Delta Live Tables and Oracle GoldenGate real-time CDC.",
  },
  {
    area: "Data Governance",
    traditional: "Traditional setups have fragmented permissions across multiple databases.",
    flytics: "We build centralized Unity Catalog and Oracle security policies.",
  },
  {
    area: "Analytics & AI",
    traditional: "Traditional BI tools lack predictive capabilities.",
    flytics: "We deploy native MLflow predictive models integrated with Oracle Analytics Cloud.",
  },
  {
    area: "Scalability",
    traditional: "Traditional infrastructure requires manual warehouse scaling and high overhead.",
    flytics: "We implement auto-scaling Databricks serverless compute.",
  },
];

/** Three columns per row separated by hairlines. */
export default function CompareSection() {
  return (
    <section className="border-t border-[#E3ECF5] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader eyebrow="How we compare" title="Traditional setups versus a Flytics build" />

        <div className="mt-14 hidden grid-cols-12 gap-8 border-b border-[#0B1F3A]/15 pb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#5B6B80] md:grid">
          <span className="col-span-3">Area</span>
          <span className="col-span-4">Traditional</span>
          <span className="col-span-5 text-[#2F6199]">With Flytics</span>
        </div>

        <ul>
          {rows.map((r, i) => (
            <FadeUp key={r.area} delay={i * 0.08}>
              <li className="grid gap-3 border-b border-[#0B1F3A]/15 py-7 md:grid-cols-12 md:gap-8">
                <h3 className="font-[family-name:var(--font-sora)] text-xl font-bold text-[#0B1F3A] md:col-span-3">
                  {r.area}
                </h3>
                <p className="text-sm leading-relaxed text-[#5B6B80] md:col-span-4">{r.traditional}</p>
                <p className="text-sm leading-relaxed text-[#0B1F3A] md:col-span-5">{r.flytics}</p>
              </li>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}
