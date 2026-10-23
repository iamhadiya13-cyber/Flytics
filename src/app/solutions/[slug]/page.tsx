import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { solutions } from "@/content/solutions";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABand from "@/components/sections/CTABand";
import Accordion from "@/components/ui/Accordion";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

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
    title: `${solution.title} | Flytics Services`,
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

  return (
    <>
      <PageHero
        eyebrow={solution.tagline ?? "Service"}
        title={solution.title}
        description={solution.description}
        crumbs={[{ label: "Services", href: "/solutions" }, { label: solution.title }]}
      >
        <Button href="/contact" variant="primary" size="lg">
          Request an Assessment
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button
          href="#capabilities"
          variant="ghost"
          size="lg"
          className="border-white/30 text-white hover:bg-white/10"
        >
          View capabilities
        </Button>
      </PageHero>

      {/* Outcomes: dark band, only when real outcomes exist */}
      {solution.outcomes.length > 0 && (
      <section className="bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F99F33]">
            <span className="h-px w-10 bg-[#F99F33]" />
            Outcomes
          </p>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {solution.outcomes.map((outcome, idx) => (
              <li
                key={idx}
                className="lg:border-l lg:border-white/15 lg:px-6 lg:first:border-l-0 lg:first:pl-0"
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
            eyebrow="What we deliver"
            title={solution.tagline ?? "What we deliver"}
          />
          <FadeUp className="mt-14">
            <Accordion
              defaultOpenId="capabilities"
              items={[
                {
                  id: "capabilities",
                  title: "What we deliver",
                  summary: `${solution.features.length} deliverables`,
                  content: (
                    <ol className="border-t border-[#0B1F3A]/10">
                      {solution.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="grid grid-cols-12 gap-x-4 border-b border-[#0B1F3A]/10 py-4"
                        >
                          <span className="col-span-2 font-[family-name:var(--font-sora)] text-sm font-semibold text-[#F99F33] sm:col-span-1">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <p className="col-span-10 text-base font-medium text-[#0B1F3A] sm:col-span-11">
                            {feat}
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

      {/* Platforms */}
      <section className="bg-[#F7FAFD] py-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 md:px-8 md:grid-cols-12">
          <FadeUp className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
              Platforms
            </p>
            <h3 className="mt-3 font-[family-name:var(--font-sora)] text-2xl font-bold text-[#0B1F3A]">
              Built on Databricks and Oracle
            </h3>
          </FadeUp>
          <FadeUp delay={0.1} className="flex items-center gap-8 md:col-span-5 md:justify-end">
            <Link href="/platforms/oracle" aria-label="Oracle platform">
              <Image
                src="/partners/oracle.svg"
                alt="Oracle"
                width={140}
                height={30}
                className="h-8 w-[140px] object-contain opacity-80 transition-opacity duration-500 hover:opacity-100"
              />
            </Link>
            <Link href="/platforms/databricks" aria-label="Databricks platform">
              <Image
                src="/partners/databricks.svg"
                alt="Databricks"
                width={140}
                height={30}
                className="h-8 w-[140px] object-contain opacity-80 transition-opacity duration-500 hover:opacity-100"
              />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Client evidence */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <FadeUp className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
                Client evidence
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-sora)] text-3xl font-bold text-[#0B1F3A]">
                See it at work
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-2xl border-l-2 border-[#F99F33] pl-5 text-lg leading-relaxed text-[#0B1F3A]">
                {solution.evidence ?? "Case study coming soon."}
              </p>
              <Link
                href="/work"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2F6199] hover:text-[#F99F33]"
              >
                View case studies
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      <CTABand />
    </>
  );
}
