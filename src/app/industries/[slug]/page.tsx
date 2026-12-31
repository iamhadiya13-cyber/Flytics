import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";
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
        title={ind.title}
        description={ind.description}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.title }]}
      >
        {/* <Button href="/contact" variant="primary" size="lg">
          Have a data challenge? Let&apos;s talk.
          <ArrowRight className="h-4 w-4" />
        </Button> */}
      </PageHero>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Industry challenges" title="What teams face" />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#5B6B80]">
            {ind.challenge}
          </p>
          <Accordion
            className="mt-12"
            defaultOpenId="deliverables"
            numbered={false}
            items={[
              {
                id: "deliverables",
                title: "What we deliver",
                content: (
                  <ol className="border-t border-[#0B1F3A]/10">
                    {ind.useCases.map(({ title, description }, index) => (
                      <li key={title} className="flex gap-5 border-b border-[#0B1F3A]/10 py-4">
                        <span aria-hidden="true" className="text-sm font-semibold text-[#F99F33]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="text-base leading-relaxed text-[#0B1F3A]">
                          <strong>{title}</strong> — {description}
                        </p>
                      </li>
                    ))}
                  </ol>
                ),
              },
            ]}
          />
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
