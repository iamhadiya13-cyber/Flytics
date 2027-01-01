import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, Factory, Landmark, ShoppingCart } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Case Studies | Flytics",
  description: "See how Flytics helped teams get reports sooner, keep data pipelines running and modernise their systems.",
  alternates: { canonical: "/case-studies" },
};

const industryIcons = {
  Manufacturing: Factory,
  "Retail & FMCG": ShoppingCart,
  "Financial Services": Landmark,
  Hospitality: Building2,
  "Events Management": CalendarDays,
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        compact
        title="Case Studies"
        description={metadata.description ?? undefined}
        crumbs={[{ label: "Case Studies" }]}
      />
      <section className="bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader title="What changed for our clients" animate={false} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-4">
            {caseStudies.map((story) => {
              const Icon = industryIcons[story.industry as keyof typeof industryIcons] ?? Building2;

              return (
                <li key={story.slug} className="min-w-0 sm:subgrid-rows-4">
                  <Card className="flex h-full flex-col sm:subgrid-rows-4">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
                        <Icon aria-hidden="true" className="size-6" />
                      </span>
                      <span className="text-xs font-semibold text-[#2F6199]">{story.industry}</span>
                    </div>
                    <h3 className="text-xl font-bold leading-snug text-[#0B1F3A]">{story.title}</h3>
                    <p className="mt-2 mb-5 text-base leading-relaxed text-[#5B6B80]">{story.results[0]}</p>
                    <Link
                      href={`/case-studies/${story.slug}`}
                      aria-label={`Read case study: ${story.title}`}
                      className="group mt-auto inline-flex w-fit items-center gap-2 text-sm font-bold text-[#2F6199] hover:text-[#1B3F6B]"
                    >
                      Read case study
                      <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
