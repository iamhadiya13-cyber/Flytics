import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import { caseStudies } from "@/content/case-studies";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Studies | Flytics",
  description: "See how teams improved reporting, connected data sources, and modernized their data platforms.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Client testimonials"
        description={metadata.description ?? undefined}
        crumbs={[{ label: "Case Studies" }]}
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Our work" title="Featured projects" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {caseStudies.map((project) => (
              <Link
                key={project.slug}
                href={`/case-studies/${project.slug}`}
                className="group flex flex-col gap-4 rounded-2xl border border-[#E3ECF5] p-6 shadow-sm hover:border-[#72A6D9]"
              >
                <p className="text-base font-semibold text-[#2F6199]">{project.industry}</p>
                <h3 className="text-xl font-bold text-[#0B1F3A]">{project.title}</h3>
                <span className="mt-auto inline-flex items-center gap-2 font-semibold text-[#2F6199]">
                  Read case study
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
