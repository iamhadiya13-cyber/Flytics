import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import DetailCardGrid from "@/components/sections/DetailCardGrid";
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
    description: ind.profile?.introduction ?? ind.description,
    alternates: { canonical: `/industries/${ind.slug}` },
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

  const relatedCase = caseStudies.find((project) => project.industry === ind.title);

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={ind.profile ? (
          <>
            {ind.title}
            <span className="mt-4 block text-balance text-xl font-semibold tracking-normal text-[#73A8D9] sm:text-2xl">
              {ind.profile.headline}
            </span>
          </>
        ) : ind.title}
        description={ind.profile?.introduction ?? ind.description}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.title }]}
      >
        {/* <Button href="/contact" variant="primary" size="lg">
          Have a data challenge? Let&apos;s talk.
          <ArrowRight className="h-4 w-4" />
        </Button> */}
      </PageHero>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader
            eyebrow="Industry Challenges"
            title={ind.profile?.challengesHeading ?? (ind.profile ? "What Slows Your Teams Down" : "What teams face")}
            description={ind.profile?.challengesIntroduction}
          />
          {ind.profile ? (
            <DetailCardGrid
              label="Challenges and business impacts"
              items={ind.profile.challenges.map(({ icon, challenge, impact }) => ({
                icon,
                title: challenge,
                description: impact,
              }))}
            />
          ) : (
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#5B6B80]">
              {ind.challenge}
            </p>
          )}
          <div className="mt-12 border-t border-[#E3ECF5] pt-12">
            <SectionHeader title="What We Deliver" />
            <DetailCardGrid label="What We Deliver" items={ind.useCases} />
          </div>
          {relatedCase && (
            <div className="mt-12">
              <Button href={`/case-studies/${relatedCase.slug}`} variant="primary" size="md">
                Read the case study
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
