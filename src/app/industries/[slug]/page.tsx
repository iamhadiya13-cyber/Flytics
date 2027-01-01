import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";
import Card from "@/components/ui/Card";
import {
  ArrowRight, Calculator, ChartNoAxesCombined, Clock, FileDiff, Keyboard,
  Layers, ShieldAlert, Unplug, Wrench, type LucideIcon,
} from "lucide-react";

const challengeIcons = { Clock, FileDiff, Keyboard, Unplug };
const deliverableIcons = { Calculator, ChartNoAxesCombined, Layers, ShieldAlert, Wrench };

function IndustryCard({ icon: Icon, title, description }: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <li className="min-w-0 sm:subgrid-rows-3">
      <Card hover={false} className="h-full sm:subgrid-rows-3 lg:p-7">
        <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
          <Icon aria-hidden="true" className="size-6" />
        </span>
        <h3 className="text-xl font-bold leading-snug text-[#0B1F3A]">{title}</h3>
        <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{description}</p>
      </Card>
    </li>
  );
}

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
            title={ind.profile ? "What Slows Your Teams Down" : "What teams face"}
          />
          {ind.profile ? (
            <ul aria-label="Challenges and business impacts" className="mt-10 grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-4">
              {ind.profile.challenges.map(({ icon, challenge, impact }) => (
                <IndustryCard key={challenge} icon={challengeIcons[icon]} title={challenge} description={impact} />
              ))}
            </ul>
          ) : (
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#5B6B80]">
              {ind.challenge}
            </p>
          )}
          {ind.profile ? (
            <div className="mt-12 border-t border-[#E3ECF5] pt-12">
              <SectionHeader title="What We Deliver" />
              <ul aria-label="What We Deliver" className="mt-10 grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-5">
                {ind.useCases.map(({ icon, title, description }) => (
                  <IndustryCard key={title} icon={icon ? deliverableIcons[icon] : Layers} title={title} description={description} />
                ))}
              </ul>
            </div>
          ) : (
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
          )}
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
