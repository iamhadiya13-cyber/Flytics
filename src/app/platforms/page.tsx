import type { Metadata } from "next";
import Image from "next/image";
import Card from "@/components/ui/Card";
import PageHero from "@/components/ui/PageHero";
import FadeUp from "@/components/motion/FadeUp";
import { getPartners } from "@/content/partners";

export const metadata: Metadata = {
  title: "Partnerships | Oracle, Databricks & Claude",
  description: "Meet Flytics’ technology partners in enterprise data engineering, analytics and AI.",
};

const partnerships = {
  databricks: {
    title: "Databricks Certified Partner",
    summary: "We use Databricks to bring enterprise data together for reporting, analytics and machine learning.",
  },
  oracle: {
    title: "Oracle Partner Network",
    summary: "We help teams connect Oracle databases and ERP systems to the data they use for daily decisions.",
  },
  claude: {
    title: "Claude Partner Network",
    summary: "Anthropic recognized Flytics as a partner in the Claude Partner Network. We use Claude to help teams interpret data and summarize business risks.",
  },
};

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology partners"
        title="Partnerships & Alliances"
        description="Our partnerships with Databricks, Oracle and Anthropic bring data engineering and AI together for enterprise teams."
        crumbs={[{ label: "Partnerships" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-5 px-4 md:grid-cols-3 md:px-8">
          {getPartners().map((partner, index) => {
            const partnership = partnerships[partner.id];
            return (
              <FadeUp key={partner.id} delay={index * 0.08}>
                <Card hover={false} className="h-full">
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
                </Card>
              </FadeUp>
            );
          })}
        </div>
      </section>
    </>
  );
}
