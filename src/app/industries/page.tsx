import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries | Flytics",
  description: "See how Flytics helps teams across industries turn scattered data into reliable insights, automate reporting and work more efficiently.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Smarter Decisions for Every Industry"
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
              summary: industry.profile?.tagline ?? industry.description,
              content: (
                <div className={industry.profile ? "grid items-start gap-6 lg:grid-cols-2 lg:gap-x-12" : "flex flex-col items-start gap-5"}>
                  <p className="max-w-3xl text-base leading-relaxed text-[#5B6B80]">
                    {industry.challenge}
                  </p>
                  {industry.profile && (
                    <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
                        What We Deliver
                      </h3>
                      <ul className="mt-3 border-t border-[#0B1F3A]/15">
                        {industry.useCases.map(({ title }) => (
                          <li key={title} className="flex items-start gap-3 border-b border-[#0B1F3A]/10 py-3 text-sm text-[#0B1F3A]">
                            <span className="mt-2.5 h-px w-4 shrink-0 bg-[#F99F33]" />
                            {title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="inline-flex w-fit items-center gap-2 font-semibold text-[#2F6199] hover:text-[#1B3F6B]"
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
