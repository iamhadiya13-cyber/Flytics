import Link from "next/link";
import { ArrowRight, Database, Layers, Truck } from "lucide-react";
import { insights } from "@/content/insights";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Insights | Flytics",
  description: "Practical guides to database migration, data integration, reliable pipelines and accurate reporting.",
};

const icons = { "Data migration": Database, "Supply chain": Truck, "Data engineering": Layers };

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Data, analytics and AI insights"
        description={metadata.description}
        crumbs={[{ label: "Insights" }]}
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-4 md:px-8 lg:grid-cols-3">
          {insights.map((article) => {
            const Icon = icons[article.category];
            return (
              <Link key={article.slug} href={`/insights/${article.slug}`}
                className="flex flex-col gap-4 rounded-2xl border border-[#E3ECF5] p-6 shadow-sm hover:border-[#72A6D9]">
                <span className="flex items-center gap-3 font-semibold text-[#2F6199]">
                  <Icon aria-hidden="true" className="size-6" />
                  {article.category}
                </span>
                <h2 className="text-xl font-bold leading-snug text-[#0B1F3A]">{article.title}</h2>
                <p className="text-base leading-relaxed text-[#5B6B80]">{article.excerpt}</p>
                <span className="mt-auto flex items-center gap-2 font-semibold text-[#2F6199]">
                  Read article <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
