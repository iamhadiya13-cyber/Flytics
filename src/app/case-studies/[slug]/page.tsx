import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { caseStudies } from "@/content/case-studies";
import PageHero from "@/components/ui/PageHero";

export async function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = caseStudies.find((entry) => entry.slug === slug);
  if (!story) return { title: "Case Study Not Found" };

  return {
    title: `${story.title} | Flytics Case Study`,
    description: story.results[0],
    alternates: { canonical: `/case-studies/${story.slug}` },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = caseStudies.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const story = caseStudies[index];
  const nextStory = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <PageHero
        compact
        eyebrow={story.industry}
        title={story.title}
        crumbs={[{ label: "Case Studies", href: "/case-studies" }]}
      />
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-8 lg:py-14">
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-bold text-[#0B1F3A]">The challenge</h2>
              <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{story.challenge}</p>
            </section>
            <section>
              <h2 className="text-xl font-bold text-[#0B1F3A]">What we did</h2>
              <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{story.solution}</p>
            </section>
          </div>
          <section className="rounded-2xl border border-[#E3ECF5] bg-[#F6F9FC] p-5 sm:p-6">
            <h2 className="text-xl font-bold text-[#0B1F3A]">What changed</h2>
            <ul className="mt-3 space-y-3">
              {story.results.map((result) => (
                <li key={result} className="flex items-start gap-2.5 text-base leading-relaxed text-[#0B1F3A]">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#2F6199]" />
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <nav aria-label="Case study navigation" className="mt-8 flex flex-col gap-4 border-t border-[#E3ECF5] pt-5 text-sm font-semibold text-[#2F6199] sm:flex-row sm:justify-between sm:gap-8">
          <Link href="/case-studies" className="inline-flex w-fit items-center gap-2 hover:underline sm:shrink-0">
            <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
            All case studies
          </Link>
          <Link href={`/case-studies/${nextStory.slug}`} className="inline-flex w-fit items-center gap-2 hover:underline sm:text-right">
            <span>Next case study — {nextStory.title}</span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </nav>
      </div>
    </>
  );
}
