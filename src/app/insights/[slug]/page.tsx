import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { insights } from "@/content/insights";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/sections/CTABand";
import LinkedinIcon from "@/components/ui/LinkedinIcon";

export async function generateStaticParams() {
  return insights.map((i) => ({
    slug: i.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = insights.find((i) => i.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: `${article.title} | Flytics Insights`,
    description: article.excerpt,
    alternates: {
      canonical: `https://flytics.com/insights/${article.slug}`,
    },
  };
}

const h2Class =
  "mt-14 font-[family-name:var(--font-sora)] text-2xl font-bold leading-snug text-[#0B1F3A]";

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = insights.find((i) => i.slug === slug);
  if (!article) notFound();

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        crumbs={[{ label: "Insights", href: "/insights" }, { label: article.category }]}
      >
        <p className="text-sm text-white/65">
          {article.author} &middot; {article.publishedAt} &middot; {article.readingTime} min read
        </p>
      </PageHero>

      <article className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-4 md:px-8">
          <p className="mb-12 flex flex-wrap items-center gap-x-3 gap-y-1 border-l-2 border-[#F99F33] pl-4 text-sm text-[#5B6B80]">
            <LinkedinIcon className="h-4 w-4 text-[#2F6199]" />
            Originally published on LinkedIn by the Flytics Architecture Practice.
            <a
              href="https://linkedin.com/company/flytics"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2F6199] hover:text-[#F99F33]"
            >
              Follow on LinkedIn &rarr;
            </a>
          </p>

          <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-[#0F172A]">
            <p className="font-[family-name:var(--font-sora)] text-xl font-medium leading-relaxed text-[#2F6199]">
              {article.excerpt}
            </p>

            <h2 className={h2Class}>
              Why Traditional Architectures Strain Under Modern Demand
            </h2>
            <p>
              For decades, enterprises built centralized data warehouses designed around rigid relational schemas and batch ETL windows. While these architectures served financial reporting adequately, the explosion of IoT telemetry, real-time demand forecasting, and cross-functional data mesh requirements has rendered legacy batch cycles obsolete.
            </p>

            <h2 className={h2Class}>
              The Convergence: Oracle Reliability Meets Databricks Lakehouse Scale
            </h2>
            <p>
              The most forward-thinking enterprises aren&apos;t ripping and replacing their mission-critical Oracle transactional cores. Instead, they are integrating Oracle Cloud Infrastructure (OCI) with Databricks Lakehouse via high-throughput CDC pipelines powered by Oracle GoldenGate and Delta Live Tables.
            </p>

            <blockquote className="my-12 border-l-4 border-[#F99F33] pl-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F99F33]">
                Key architectural takeaway
              </p>
              <p className="mt-3 font-[family-name:var(--font-sora)] text-xl font-semibold leading-snug text-[#0B1F3A]">
                By establishing automated change data capture from Oracle Exadata directly into Unity Catalog-governed Delta Bronze tables, organizations preserve transactional integrity while unlocking sub-minute ML feature serving.
              </p>
            </blockquote>

            <h2 className={h2Class}>Practical Steps for Architecture Teams</h2>
            <p>
              When initiating a modernization engagement, start with an empirical schema dependency audit. Identify high-cost nightly batch jobs and classify them by business impact. Re-platforming high-frequency queries first yields the fastest TCO payback and builds internal confidence across executive stakeholders.
            </p>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#0B1F3A]/15 pt-8">
            <Link href="/insights" className="text-sm font-semibold text-[#2F6199] hover:text-[#F99F33]">
              &larr; Back to all insights
            </Link>
            <Button href="/contact" variant="primary" size="sm">
              Discuss this with our architects
            </Button>
          </div>
        </div>
      </article>

      <CTABand />
    </>
  );
}
