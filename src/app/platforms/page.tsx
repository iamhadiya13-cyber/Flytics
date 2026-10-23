import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import MigrationDiagram from "@/components/sections/MigrationDiagram";
import CTABand from "@/components/sections/CTABand";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Platforms & Partners | Oracle & Databricks Ecosystem",
  description:
    "Official partner ecosystem: Oracle OCI, Autonomous Database, Databricks Lakehouse, Delta Lake, and Unity Catalog.",
};

const platforms = [
  {
    name: "Oracle",
    logo: "/partners/oracle.svg",
    href: "/platforms/oracle",
    title: "Oracle Cloud & Database Ecosystem",
    text: "Specialised engineering across Oracle Cloud Infrastructure (OCI), Autonomous Database, Oracle Data Integrator (ODI), GoldenGate real-time replication, and EPM Cloud.",
    caps: [
      "Autonomous Data Warehouse (ADW) design and optimisation",
      "Oracle GoldenGate zero-downtime replication",
      "OCI architecture and landing zone governance",
      "Oracle Analytics Cloud (OAC) semantic layer modelling",
    ],
    cta: "Explore Oracle services",
  },
  {
    name: "Databricks",
    logo: "/partners/databricks.svg",
    href: "/platforms/databricks",
    title: "Databricks Lakehouse Platform",
    text: "End-to-end lakehouse modernisation: Delta Lake reliability, Unity Catalog governance, Delta Live Tables and MLflow operationalisation.",
    caps: [
      "Medallion architecture (Bronze / Silver / Gold) deployment",
      "Unity Catalog data lineage, audit and RBAC governance",
      "Real-time Spark streaming and Delta Live Tables (DLT)",
      "MLflow feature store and predictive model lifecycle",
    ],
    cta: "Explore Databricks Lakehouse",
  },
];

export default function PlatformsPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology ecosystem"
        title="The platforms we build on, and the partners behind them"
        description="Flytics engineers work with Oracle and Databricks reference architectures, and stay platform-neutral when your business needs something else."
        crumbs={[{ label: "Platforms" }]}
      />

      {platforms.map((p, i) => (
        <section
          key={p.name}
          className={i % 2 === 0 ? "bg-white py-20 lg:py-28" : "bg-[#F7FAFD] py-20 lg:py-28"}
        >
          <div className="mx-auto grid max-w-[1200px] gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-16">
            <FadeUp className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
              <Image
                src={p.logo}
                alt={`${p.name} partner`}
                width={200}
                height={44}
                className="h-11 w-[200px] object-contain object-left"
              />
              <h2 className="mt-8 font-[family-name:var(--font-sora)] text-3xl font-bold leading-tight text-[#0B1F3A] lg:text-4xl">
                {p.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5B6B80]">{p.text}</p>
              <Link
                href={p.href}
                className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#2F6199] hover:text-[#F99F33]"
              >
                {p.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
              </Link>
            </FadeUp>

            <FadeUp delay={0.1} className={`lg:col-span-7 ${i % 2 ? "lg:order-1" : ""}`}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
                Core capabilities
              </p>
              <ul className="mt-4 border-t border-[#0B1F3A]/15">
                {p.caps.map((c, n) => (
                  <li key={c} className="flex gap-5 border-b border-[#0B1F3A]/15 py-5">
                    <span className="font-[family-name:var(--font-sora)] text-sm font-semibold text-[#F99F33]">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base text-[#0B1F3A]">{c}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </section>
      ))}

      <MigrationDiagram />
      <CTABand />
    </>
  );
}
