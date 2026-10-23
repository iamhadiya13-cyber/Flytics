import Link from "next/link";
import { insights } from "@/content/insights";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowUpRight } from "lucide-react";

/** Editorial reading list: no cards, one hairline row per article. */
export default function InsightsTeaser() {
  return (
    <section className="bg-[#F7FAFD] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Insights"
          title="Notes from the people doing the work"
          description="Reference architectures and lessons from modernising critical data systems."
        />

        <ul className="mt-14 border-t border-[#0B1F3A]/15">
          {insights.map((item, idx) => (
            <FadeUp key={item.id} delay={idx * 0.08}>
              <li className="border-b border-[#0B1F3A]/15">
                <Link
                  href={`/insights/${item.slug}`}
                  className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 py-7"
                >
                  <span className="col-span-12 text-xs font-semibold uppercase tracking-widest text-[#2F6199] sm:col-span-2">
                    {item.category}
                  </span>
                  <h3 className="col-span-11 font-[family-name:var(--font-sora)] text-xl font-bold leading-snug text-[#0B1F3A] transition-transform duration-500 group-hover:translate-x-2 sm:col-span-8 lg:text-2xl">
                    {item.title}
                    <span className="mt-2 block text-sm font-normal text-[#5B6B80]">
                      {item.author} &middot; {item.readingTime} min read
                    </span>
                  </h3>
                  <ArrowUpRight className="col-span-1 justify-self-end text-[#2F6199] transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F99F33]" />
                </Link>
              </li>
            </FadeUp>
          ))}
        </ul>

        <div className="mt-10">
          <Link
            href="/insights"
            className="link-underline text-sm font-bold text-[#2F6199]"
          >
            Browse all insights
          </Link>
        </div>
      </div>
    </section>
  );
}
