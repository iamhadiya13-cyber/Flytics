import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries | Flytics",
  description: "Explore how Flytics helps teams in six industries connect data, automate reporting, and improve operations.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Data solutions for your industry"
        description={metadata.description ?? undefined}
        crumbs={[{ label: "Industries" }]}
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <Accordion
            defaultOpenId={industries[0].slug}
            items={industries.map((industry) => ({
              id: industry.slug,
              title: industry.title,
              summary: industry.description,
              content: (
                <div className="flex flex-col items-start gap-5">
                  <p className="max-w-3xl text-base leading-relaxed text-[#5B6B80]">
                    {industry.challenge}
                  </p>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex items-center gap-2 font-semibold text-[#2F6199] hover:text-[#1B3F6B]"
                  >
                    Explore {industry.title}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              ),
            }))}
          />
        </div>
      </section>
    </>
  );
}
