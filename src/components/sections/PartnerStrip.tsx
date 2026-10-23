import FadeUp from "@/components/motion/FadeUp";
import Marquee from "@/components/motion/Marquee";
import Image from "next/image";
import { getPartners } from "@/content/partners";

const ecosystems = [
  {
    name: "Databricks",
    badge: "Databricks Certified Partner",
    text: "Unified Lakehouse Architecture, Delta Live Tables, Unity Catalog Governance, and MLflow Machine Learning.",
    href: "/platforms/databricks",
  },
  {
    name: "Oracle",
    badge: "Oracle Partner Network",
    text: "Enterprise ERP Ingestion, GoldenGate Real-Time Replication, OCI Cloud Infrastructure, and Oracle Analytics Cloud.",
    href: "/platforms/oracle",
  },
];

export default function PartnerStrip() {
  const partners = getPartners();
  return (
    <section
      aria-label="Official partnerships and ecosystems"
      className="border-b border-[#E3ECF5] bg-[#F7FAFD] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <FadeUp className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#5B6B80]">
            Official partnerships &amp; ecosystems
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-sora)] !text-xl font-bold text-[#0B1F3A] sm:!text-2xl">
            Built with enterprise standards and trusted technology partners.
          </h2>
        </FadeUp>
      </div>

      {/* Infinite circling strip */}
      <div className="relative mt-8 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <Marquee speed={28} className="[--gap:3rem] py-2">
          {[0, 1, 2].flatMap((round) =>
            partners.map((p) => (
              <div
                key={`${round}-${p.name}`}
                className="group flex h-16 w-[220px] shrink-0 items-center justify-center opacity-70 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0"
                aria-label={p.name}
              >
                {p.logo ? (
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={180}
                    height={40}
                    className={`h-10 w-[180px] object-contain ${p.id === "databricks" ? "scale-[1.3]" : ""}`}
                  />
                ) : (
                  p.fallback
                )}
              </div>
            ))
          )}
        </Marquee>
      </div>

      {/* The two ecosystems, as open text */}
      <div className="mx-auto mt-12 grid max-w-[1200px] gap-10 px-4 md:grid-cols-2 md:gap-16 md:px-8">
        {ecosystems.map((e, i) => (
          <FadeUp key={e.name} delay={i * 0.12}>
            <div className="border-t border-[#0B1F3A]/15 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F99F33]">
                {e.badge}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-sora)] text-2xl font-bold text-[#0B1F3A]">
                {e.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5B6B80]">{e.text}</p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
