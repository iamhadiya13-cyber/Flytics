import type { Metadata } from "next";
import Link from "next/link";
import { insights } from "@/content/insights";
import PageHero from "@/components/ui/PageHero";
import CTABand from "@/components/sections/CTABand";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering Insights & Articles | Flytics",
  description:
    "Technical analyses, reference architectures, and migration blueprints for enterprise data leaders.",
};

export default function InsightsPage() {
  const [lead, ...rest] = insights;

  return (
    <>
      <PageHero
        eyebrow="Knowledge Base"
        title="Engineering insights and migration blueprints"
        description="Deep technical analysis and practical guidance written by our practicing data architects."
        crumbs={[{ label: "Insights" }]}
      />

      {/* Lead article */}
      {lead && (
        <section className="bg-white pt-20 lg:pt-28">
          <div className="mx-auto max-w-[1200px] px-4 md:px-8">
            <FadeUp>
              <Link
                href={`/insights/${lead.slug}`}
                className="group grid gap-8 border-b border-[#0B1F3A]/15 pb-14 lg:grid-cols-12 lg:gap-12"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199] lg:col-span-3">
                  Latest &middot; {lead.category}
                </p>
                <div className="lg:col-span-9">
                  <h2 className="font-[family-name:var(--font-sora)] text-3xl font-bold leading-tight text-[#0B1F3A] transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl">
                    {lead.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5B6B80]">
                    {lead.excerpt}
                  </p>
                  <p className="mt-6 flex items-center gap-3 text-sm text-[#5B6B80]">
                    {lead.author} &middot; {lead.readingTime} min read
                    <ArrowUpRight className="h-5 w-5 text-[#2F6199] transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F99F33]" />
                  </p>
                </div>
              </Link>
            </FadeUp>
          </div>
        </section>
      )}

      {/* Reading list */}
      <section className="bg-white pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <ul>
            {rest.map((article, idx) => (
              <FadeUp key={article.id} delay={idx * 0.08}>
                <li className="border-b border-[#0B1F3A]/15">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 py-8"
                  >
                    <span className="col-span-12 text-xs font-semibold uppercase tracking-widest text-[#2F6199] sm:col-span-3">
                      {article.category}
                    </span>
                    <div className="col-span-11 transition-transform duration-500 group-hover:translate-x-2 sm:col-span-8">
                      <h2 className="font-[family-name:var(--font-sora)] text-xl font-bold leading-snug text-[#0B1F3A] lg:text-2xl">
                        {article.title}
                      </h2>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5B6B80]">
                        {article.excerpt}
                      </p>
                      <p className="mt-3 text-xs text-[#5B6B80]">
                        {article.author} &middot; {article.readingTime} min read
                      </p>
                    </div>
                    <ArrowUpRight className="col-span-1 justify-self-end text-[#2F6199] transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F99F33]" />
                  </Link>
                </li>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      <CTABand />
    </>
  );
}
