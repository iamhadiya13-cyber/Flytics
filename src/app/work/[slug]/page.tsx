import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudies } from "@/content/case-studies";
import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/sections/CTABand";
import Accordion from "@/components/ui/Accordion";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

export async function generateStaticParams() {
  return caseStudies.map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((c) => c.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} | Flytics Case Study`,
    description: project.challenge,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = caseStudies.findIndex((c) => c.slug === slug);
  if (projectIndex === -1) notFound();

  const project = caseStudies[projectIndex];
  const nextProject = caseStudies[(projectIndex + 1) % caseStudies.length];

  return (
    <>
      <PageHero
        eyebrow={`${project.industry} · ${project.client}`}
        title={project.title}
        crumbs={[{ label: "Work", href: "/work" }, { label: project.industry }]}
      />

      {/* Problem / Approach / Results as accordion rows */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader
            eyebrow="The project"
            title="Problem, approach and result"
            description="Open each step to read how the work unfolded."
          />
          <FadeUp className="mt-14">
            <Accordion
              defaultOpenId="problem"
              items={[
                {
                  id: "problem",
                  title: "The problem",
                  summary: "What was getting in the way",
                  content: (
                    <p className="max-w-3xl text-lg leading-relaxed text-[#0F172A]">
                      {project.challenge}
                    </p>
                  ),
                },
                {
                  id: "approach",
                  title: "The approach",
                  summary: "What we built and how",
                  content: (
                    <p className="max-w-3xl text-lg leading-relaxed text-[#0F172A]">
                      {project.solution}
                    </p>
                  ),
                },
                {
                  id: "results",
                  title: "The results",
                  summary: `${project.results.length} measurable outcomes`,
                  content: (
                    <ul className="border-t border-[#0B1F3A]/10">
                      {project.results.map((res, idx) => (
                        <li
                          key={idx}
                          className="flex gap-5 border-b border-[#0B1F3A]/10 py-4"
                        >
                          <span className="font-[family-name:var(--font-sora)] text-sm font-semibold text-[#F99F33]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <p className="text-base font-medium text-[#0B1F3A]">{res}</p>
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]}
            />
          </FadeUp>
        </div>
      </section>

      {/* Testimonial */}
      {project.testimonial && (
        <section className="bg-white py-20 lg:py-28">
          <FadeUp className="mx-auto max-w-[900px] px-4 md:px-8">
            <span
              aria-hidden="true"
              className="font-[family-name:var(--font-sora)] text-8xl font-extrabold leading-none text-[#F99F33]"
            >
              &ldquo;
            </span>
            <blockquote className="-mt-6 font-[family-name:var(--font-sora)] text-2xl font-semibold leading-snug text-[#0B1F3A] sm:text-3xl">
              {project.testimonial}
            </blockquote>
            <p className="mt-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#2F6199]">
              <span className="h-px w-10 bg-[#F99F33]" />
              {project.client}
            </p>
          </FadeUp>
        </section>
      )}

      {/* Next project */}
      <section className="border-t border-[#0B1F3A]/15 bg-[#F7FAFD] py-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 md:px-8 sm:flex-row sm:items-center">
          <Link href="/work" className="link-underline text-sm font-semibold text-[#5B6B80] hover:text-[#0B1F3A]">
            &larr; Back to all case studies
          </Link>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group inline-flex items-center gap-3 font-[family-name:var(--font-sora)] text-lg font-bold text-[#2F6199] hover:text-[#F99F33]"
          >
            Next: {nextProject.title}
            <ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-2" />
          </Link>
        </div>
      </section>

      <CTABand />
    </>
  );
}
