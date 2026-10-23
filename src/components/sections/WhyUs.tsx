import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/motion/FadeUp";

const reasons = [
  {
    title: "Direct access to insights",
    text: "Automated Databricks pipelines move information from Oracle ERP and transactional databases directly to your dashboard without manual intervention. Clean metrics when you need them.",
  },
  {
    title: "Structured for security",
    text: "Data governance is handled early. We implement Oracle security protocols and Databricks Unity Catalog to enforce compliance, access controls, and strict auditing.",
  },
  {
    title: "Focused on practical outcomes",
    text: "Technology serves the business, not the other way around. Every engineering decision connects directly to an operational goal.",
  },
];

/** Three open numbered columns. */
export default function WhyUs() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Why work with us"
          title="Quiet, reliable data infrastructure"
        />
        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {reasons.map((r, i) => (
            <FadeUp key={r.title} delay={i * 0.12}>
              <p className="font-[family-name:var(--font-sora)] text-5xl font-extrabold text-[#F99F33]/70">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 border-t border-[#0B1F3A]/15 pt-4 font-[family-name:var(--font-sora)] text-xl font-bold text-[#0B1F3A]">
                {r.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5B6B80]">{r.text}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
