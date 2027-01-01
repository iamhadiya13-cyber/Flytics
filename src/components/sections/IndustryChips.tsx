import Link from "next/link";
import { industries } from "@/content/industries";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight, Building2, CalendarDays, Factory, Landmark, ShoppingCart, Zap, type LucideIcon } from "lucide-react";

const industryIcons: Record<string, LucideIcon> = { Building2, CalendarDays, Factory, Landmark, ShoppingCart, Zap };

export default function IndustryChips() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Our Industry Expertise"
          title="Quality Solutions for the Industries We Serve"
          description="Data and AI solutions shaped around the challenges, processes and goals of your sector."
        />

        <FadeUp className="mt-10 grid gap-5 md:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industryIcons[industry.icon];

            return (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group flex flex-col items-start rounded-2xl border border-[#E3ECF5] bg-white p-6 shadow-[0_10px_30px_-12px_rgba(11,31,58,0.25)] transition-[border-color,box-shadow] hover:border-[#72A6D9] hover:shadow-[0_16px_40px_-12px_rgba(11,31,58,0.3)] md:subgrid-rows-4"
              >
                {Icon && <Icon aria-hidden="true" className="mb-4 h-7 w-7 text-[#2F6199]" />}
                <h3 className="mb-2 text-xl leading-snug font-bold text-[#0B1F3A] group-hover:text-[#2F6199]">
                  {industry.title}
                </h3>
                <p className="mb-4 text-base leading-relaxed text-[#5B6B80]">{industry.description}</p>
                <ArrowRight aria-hidden="true" className="mt-auto h-5 w-5 text-[#2F6199] transition-transform group-hover:translate-x-1" />
              </Link>
            );
          })}
        </FadeUp>
      </div>
    </section>
  );
}
