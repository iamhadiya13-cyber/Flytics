import type { Metadata } from "next";
import Image from "next/image";
import Card from "@/components/ui/Card";
import PageHero from "@/components/ui/PageHero";
import FadeUp from "@/components/motion/FadeUp";
import { getPartners } from "@/content/partners";

const introduction =
  "We pair leading data and AI technologies with our expertise to help your business make smarter decisions, work more efficiently and grow with confidence.";

export const metadata: Metadata = {
  title: "Partnerships | Oracle, Databricks & Claude",
  description: introduction,
  alternates: { canonical: "/partnerships" },
};

const partnerships = {
  databricks: {
    title: "Databricks Certified Partner",
    summary: "We unify your business data in an open data lakehouse on Databricks, giving you reliable reporting, deeper insights, accurate forecasting and a strong foundation for AI/ML.",
    expertise: [
      "Data Platform Design & Creation",
      "Legacy Workflow Migration",
      "Automated Data Processing",
      "AI Forecasting & Risk Detection",
      "Performance & Cost Optimization",
    ],
  },
  oracle: {
    title: "Oracle Partner Network",
    summary: "We connect your Oracle databases and business systems, so your teams have reliable data for faster, confident daily decisions.",
    expertise: [
      "Oracle System Integration",
      "Data Warehouse Design",
      "Business Integration Solution",
      "Oracle Fusion Data Intelligence",
      "Business Dashboard & Reporting",
      "Managed Oracle Services",
    ],
  },
  claude: {
    title: "Claude Partner Network",
    summary: "We use Claude to help your teams make sense of complex data, spot business risks early and act with confidence.",
    expertise: [
      "AI-Powered Data Insights",
      "Business Risk Summaries",
      "Plain-Language Data Questions",
      "Routine Task Assistance",
      "AI Task Automation",
    ],
  },
};

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Partners"
        title="Powered by Trusted Technology"
        description={introduction}
        crumbs={[{ label: "Partnerships" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-5 px-4 md:grid-cols-3 md:gap-y-0 md:px-8">
          {getPartners().map((partner, index) => {
            const partnership = partnerships[partner.id];
            return (
              <FadeUp
                key={partner.id}
                delay={index * 0.08}
                className="min-w-0 md:row-span-4 md:grid md:grid-rows-subgrid"
              >
                <Card hover={false} className="md:row-span-4 md:grid md:grid-rows-subgrid">
                  <div className="mb-6 flex h-12 items-center">
                    {partner.logo ? (
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={180}
                        height={44}
                        className="h-11 w-full max-w-[180px] object-contain object-left"
                      />
                    ) : partner.fallback}
                  </div>
                  <h2 className="text-xl font-bold text-[#0B1F3A]">{partnership.title}</h2>
                  <p className="mt-3 text-base leading-relaxed text-[#5B6B80]">{partnership.summary}</p>
                  <div className="mt-5 border-t border-[#E3ECF5] pt-5">
                    <h3 className="text-base font-semibold text-[#0B1F3A]">Our Expertise</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#5B6B80] marker:text-[#2F6199]">
                      {partnership.expertise.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </Card>
              </FadeUp>
            );
          })}
        </div>
      </section>
    </>
  );
}
