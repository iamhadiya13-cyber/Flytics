import Link from "next/link";
import { ArrowRight, CodeXml, Handshake, Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import PartnerStrip from "@/components/sections/PartnerStrip";

export const metadata = {
  title: "About Flytics",
  description: "Meet the people behind Flytics and learn how we help businesses make better decisions with data.",
};

const journey = [
  {
    title: "Visual analytics",
    description: "We started by building interactive dashboards so business teams could explore trends and understand what was driving performance.",
  },
  {
    title: "Data engineering and integration",
    description: "As clients began comparing figures across systems, we helped them connect those sources and automate the work of preparing data for reports.",
  },
  {
    title: "AI-driven analytics",
    description: "Today, our partnerships with Databricks, Oracle, and Anthropic help us build on that foundation. Teams can use AI to identify supply chain disruptions and see which orders need attention first.",
  },
];
const commitments = [
  {
    title: "Reliable engineering",
    icon: CodeXml,
    description: "We test data quality and build systems your teams can rely on for day-to-day decisions.",
  },
  {
    title: "Business priorities",
    icon: Handshake,
    description: "We agree on the decisions your team needs to make before choosing the tools to support them.",
  },
  {
    title: "Team ownership",
    icon: Users,
    description: "We document the system and train your team to manage it after handover.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Making business decisions easier"
        description={metadata.description}
        crumbs={[{ label: "About" }]}
      />

      <section id="who-we-are" className="scroll-mt-28 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Company" title="Who We Are" />
          <div className="mt-6 max-w-4xl space-y-4 text-base leading-relaxed text-[#5B6B80]">
            <p className="text-lg font-medium leading-relaxed text-[#0B1F3A]">
              Flytics brings together data engineers, analysts, and industry specialists to help
              businesses make better decisions with their data.
            </p>
            <p>
              We work with your team to understand the questions behind each report. For example,
              a retail team might need to know which products risk running out. We connect sales
              and inventory records, automate updates, and build dashboards that let the team
              explore stock levels by product and location.
            </p>
          </div>
          <Link href="/life-at-flytics" className="mt-6 inline-flex items-center gap-2 text-base font-bold text-[#2F6199] hover:text-[#1B3F6B]">
            Explore Life@Flytics
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="story" className="scroll-mt-28 border-t border-[#E3ECF5] bg-[#F6F9FC] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Our journey" title="Our Story" />
          <ol className="mt-9 max-w-4xl border-l border-[#B8D0E9]">
            {journey.map(({ title, description }) => (
              <li key={title} className="relative pb-8 pl-7 last:pb-0 sm:pl-10">
                <span aria-hidden="true" className="absolute -left-1.5 top-2.5 size-3 rounded-full bg-[#F99F33]" />
                <h3 className="text-xl font-bold text-[#0B1F3A]">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-t border-[#E3ECF5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Our commitments" title="What clients can expect" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {commitments.map(({ icon: Icon, title, description }) => (
              <Card key={title} hover={false} className="md:subgrid-rows-3">
                <Icon aria-hidden="true" className="mb-4 h-7 w-7 text-[#2F6199]" />
                <h3 className="text-xl font-bold text-[#0B1F3A]">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline eyebrow="Approach" title="How we deliver" compact />
      <PartnerStrip />
    </>
  );
}
