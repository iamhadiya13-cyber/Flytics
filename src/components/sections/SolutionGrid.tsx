import { ChartNoAxesCombined, Cpu, Database, Network, type LucideIcon } from "lucide-react";
import { serviceOfferings } from "@/content/solutions";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/motion/FadeUp";
import OfferingCard from "@/components/sections/OfferingCard";

const icons: Partial<Record<string, LucideIcon>> = { BarChart3: ChartNoAxesCombined, Cpu, Database, Network };

export default function SolutionGrid() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Our Services"
          title="From Scattered Data to Smarter Decisions"
          description="End-to-end data services that turn your information into reliable insights, streamlined processes and sustainable growth."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-4">
          {serviceOfferings.map((offering, index) => (
            <FadeUp key={offering.slug} className="sm:subgrid-rows-4" delay={index * 0.08}>
              <OfferingCard offering={offering} icon={icons[offering.icon] ?? Database} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
