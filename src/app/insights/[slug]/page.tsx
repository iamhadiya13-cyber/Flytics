import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { allInsights as insights } from "@/content/insights";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";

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
    alternates: { canonical: `/insights/${article.slug}` },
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
        <p className="text-sm text-white/65">{Math.ceil(article.sections.map((section) => section.description).join(" ").split(/\s+/).length / 200)} min read</p>
      </PageHero>

      <article className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-4 md:px-8">
          <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-[#0F172A]">
            <p className="font-[family-name:var(--font-sora)] text-xl font-medium leading-relaxed text-[#2F6199]">
              {article.excerpt}
            </p>

            {article.sections.map(({ title, description }) => (
              <section key={title}>
                <h2 className={h2Class}>{title}</h2>
                <p className="mt-4">{description}</p>
              </section>
            ))}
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
    </>
  );
}
