import { FileCode, ShieldAlert } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";
import SectionHeader from "@/components/ui/SectionHeader";
import OfferingCard from "@/components/sections/OfferingCard";
import { solutionOfferings } from "@/content/solutions";

export default function ServiceHighlights() {
  return (
    <section className="border-t border-[#E3ECF5] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Our Solutions"
          title="Built for Business Challenges"
          description="Data and AI solutions that help you reduce risk, modernise your systems and move forward with confidence."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {solutionOfferings.map((offering, index) => (
            <FadeUp key={offering.slug} className="sm:subgrid-rows-4" delay={index * 0.08}>
              <OfferingCard offering={offering} icon={offering.icon === "ShieldAlert" ? ShieldAlert : FileCode} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
