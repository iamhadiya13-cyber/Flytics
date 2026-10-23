import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/content/industries";
import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/sections/CTABand";
import Accordion from "@/components/ui/Accordion";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries | Specialized Enterprise Data Architectures",
  description:
    "Domain-specific data engineering for Manufacturing, Pharma, Utilities, and Retail & CPG.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industry Expertise"
        title="Engineered for the demands of your sector"
        description="We understand regulatory compliance, sensor telemetry volume, and supply chain constraints because we've built for them."
        crumbs={[{ label: "Industries" }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <FadeUp>
            <Accordion
              defaultOpenId={industries[0]?.slug}
              items={industries.map((ind) => ({
                id: ind.slug,
                title: ind.title,
                summary: ind.description,
                meta: `${ind.useCases.length} use cases`,
                content: (
                  <div className="grid gap-8 lg:grid-cols-12">
                    <ul className="space-y-2.5 text-sm text-[#0B1F3A] lg:col-span-8">
                      {ind.useCases.map((uc) => (
                        <li key={uc} className="flex items-start gap-3">
                          <span className="mt-2.5 h-px w-4 shrink-0 bg-[#F99F33]" />
                          {uc}
                        </li>
                      ))}
                    </ul>
                    <div className="lg:col-span-4 lg:text-right">
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="group inline-flex items-center gap-2 text-sm font-bold text-[#2F6199] hover:text-[#F99F33]"
                      >
                        Explore {ind.title}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                ),
              }))}
            />
          </FadeUp>
        </div>
      </section>

      <CTABand />
    </>
  );
}
