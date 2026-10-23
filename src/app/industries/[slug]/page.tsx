import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABand from "@/components/sections/CTABand";
import Accordion from "@/components/ui/Accordion";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

export async function generateStaticParams() {
  return industries.map((i) => ({
    slug: i.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) return { title: "Industry Not Found" };

  return {
    title: `${ind.title} Data Solutions | Flytics`,
    description: ind.description,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  const relatedCase =
    caseStudies.find((c) =>
      c.industry.toLowerCase().includes(ind.slug.split("-")[0])
    ) || caseStudies[0];

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={`${ind.title} Data Intelligence`}
        description={ind.description}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.title }]}
      >
        <Button href="/contact" variant="primary" size="lg">
          Request {ind.title} Assessment
          <ArrowRight className="h-4 w-4" />
        </Button>
      </PageHero>

      {/* Challenges: numbered rows */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader
            eyebrow="The bottlenecks"
            title="Common challenges we solve"
            description="Where decisions usually get stuck in this sector."
          />
          <FadeUp className="mt-14">
            <Accordion
              defaultOpenId="challenges"
              items={[
                {
                  id: "challenges",
                  title: "Common challenges",
                  summary: `${ind.painPoints.length} bottlenecks in this sector`,
                  content: (
                    <ol className="border-t border-[#0B1F3A]/10">
                      {ind.painPoints.map((pp, idx) => (
                        <li
                          key={idx}
                          className="grid grid-cols-12 gap-x-4 border-b border-[#0B1F3A]/10 py-4"
                        >
                          <span className="col-span-2 font-[family-name:var(--font-sora)] text-sm font-semibold text-[#F99F33] sm:col-span-1">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <p className="col-span-10 text-base font-medium text-[#0B1F3A] sm:col-span-11">
                            {pp}
                          </p>
                        </li>
                      ))}
                    </ol>
                  ),
                },
              ]}
            />
          </FadeUp>
        </div>
      </section>

      {/* Use cases: dark band, two columns */}
      <section className="relative overflow-hidden bg-[#0B1F3A] py-20 text-white lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#F99F33]/10 blur-[120px]"
        />
        <div className="relative mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader
            invert
            eyebrow="Our production solutions"
            title="Proven engineering use cases"
          />
          <FadeUp className="mt-14">
            <Accordion
              invert
              defaultOpenId="usecases"
              items={[
                {
                  id: "usecases",
                  title: "Production use cases",
                  summary: `${ind.useCases.length} solutions we have engineered`,
                  content: (
                    <ul className="border-t border-white/15">
                      {ind.useCases.map((uc, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-4 border-b border-white/15 py-4 text-base text-white/85"
                        >
                          <span className="mt-2.5 h-px w-6 shrink-0 bg-[#F99F33]" />
                          {uc}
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

      {/* Related case study */}
      <section className="bg-[#F7FAFD] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 md:px-8 lg:grid-cols-12">
          <FadeUp className="lg:col-span-5">
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
              <span className="h-px w-10 bg-[#F99F33]" />
              Success in this vertical
            </p>
            <h2 className="font-[family-name:var(--font-sora)] text-3xl font-bold leading-[1.12] tracking-tight text-[#0B1F3A] sm:text-4xl">
              Featured {ind.title} case study
            </h2>
          </FadeUp>
          <FadeUp delay={0.1} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2F6199]">
              {relatedCase.industry}
            </p>
            <h3 className="mt-3 font-[family-name:var(--font-sora)] text-2xl font-bold leading-snug text-[#0B1F3A]">
              {relatedCase.title}
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5B6B80]">
              {relatedCase.solution}
            </p>
            <div className="mt-8">
              <Button href={`/work/${relatedCase.slug}`} variant="primary" size="md">
                Read the detailed case study
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>

      <CTABand />
    </>
  );
}
