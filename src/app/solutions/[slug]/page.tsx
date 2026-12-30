import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutions } from "@/content/solutions";
// import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";
import FadeUp from "@/components/motion/FadeUp";
// import { ArrowRight } from "lucide-react";

export async function generateStaticParams() {
  return solutions.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) return { title: "Solution Not Found" };

  return {
    title: `${solution.title} | ${solution.category}`,
    description: solution.description,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) notFound();
  const isService = solution.category === "Service";

  return (
    <>
      <PageHero
        eyebrow={isService ? solution.tagline ?? "Service" : solution.title}
        title={isService ? solution.title : solution.tagline ?? solution.title}
        description={solution.description}
        crumbs={[
          { label: solution.category, href: isService ? "/services" : "/solutions" },
          { label: solution.title },
        ]}
      >
        {/* <Button href="/contact" variant="primary" size="lg">
          {solution.contactLabel}
          <ArrowRight className="h-4 w-4" />
        </Button> */}
      </PageHero>

      {/* Outcomes are shown when measured results are available. */}
      {solution.outcomes.length > 0 && (
      <section className="border-b border-[#E3ECF5] bg-white py-16 text-[#0B1F3A]">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
            <span className="h-px w-10 bg-[#F99F33]" />
            Outcomes
          </p>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {solution.outcomes.map((outcome, idx) => (
              <li
                key={idx}
                className="lg:border-l lg:border-[#0B1F3A]/15 lg:px-6 lg:first:border-l-0 lg:first:pl-0"
              >
                <FadeUp delay={idx * 0.1}>
                  <p className="font-[family-name:var(--font-sora)] text-lg font-semibold leading-snug">
                    {outcome}
                  </p>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      {/* Capabilities */}
      <section id="capabilities" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader
            eyebrow={isService ? "What we deliver" : undefined}
            title={isService ? solution.tagline ?? "What we deliver" : "What we deliver"}
          />
          {solution.metric && (
            <FadeUp className="mt-7 border-l-2 border-[#F99F33] py-1 pl-4">
              <p className="text-xl font-bold text-[#1B3F6B]">{solution.metric.value}</p>
              <p className="mt-1 text-base text-[#5B6B80]">{solution.metric.label}</p>
            </FadeUp>
          )}
          <FadeUp className="mt-14">
            <Accordion
              defaultOpenId="capabilities"
              items={[
                {
                  id: "capabilities",
                  title: isService ? "What we deliver" : "Capabilities",
                  summary: `${solution.features.length} deliverables`,
                  content: (
                    <ol className="border-t border-[#0B1F3A]/10">
                      {solution.features.map((feature, idx) => (
                        <li
                          key={feature.title}
                          className="grid grid-cols-12 gap-x-4 border-b border-[#0B1F3A]/10 py-4"
                        >
                          <span className="col-span-2 font-[family-name:var(--font-sora)] text-sm font-semibold text-[#F99F33] sm:col-span-1">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <p className="col-span-10 text-base font-medium text-[#0B1F3A] sm:col-span-11">
                            <strong>{feature.title}</strong> — {feature.description}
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

    </>
  );
}
