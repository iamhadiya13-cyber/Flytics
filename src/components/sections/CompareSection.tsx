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

/** Dark band, three columns per row, hairlines only. */
export default function CompareSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] py-20 text-white lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-[#2F6199]/40 blur-[130px]"
      />
      <div className="relative mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader invert eyebrow="How we compare" title="Traditional setups versus a Flytics build" />

        <div className="mt-14 hidden grid-cols-12 gap-8 border-b border-white/20 pb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/50 md:grid">
          <span className="col-span-3">Area</span>
          <span className="col-span-4">Traditional</span>
          <span className="col-span-5 text-[#F99F33]">With Flytics</span>
        </div>

        <ul>
          {rows.map((r, i) => (
            <FadeUp key={r.area} delay={i * 0.08}>
              <li className="grid gap-3 border-b border-white/15 py-7 md:grid-cols-12 md:gap-8">
                <h3 className="font-[family-name:var(--font-sora)] text-xl font-bold text-white md:col-span-3">
                  {r.area}
                </h3>
                <p className="text-sm leading-relaxed text-white/55 md:col-span-4">{r.traditional}</p>
                <p className="text-sm leading-relaxed text-white md:col-span-5">{r.flytics}</p>
              </li>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}
