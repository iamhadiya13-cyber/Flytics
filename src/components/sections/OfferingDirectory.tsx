import Link from "next/link";
import { getOfferingPath } from "@/content/solutions";
import type { Solution } from "@/types/content";
import PageHero from "@/components/ui/PageHero";
import Accordion from "@/components/ui/Accordion";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

interface OfferingDirectoryProps {
  eyebrow: string;
  heading: string;
  title: string;
  description: string;
  offerings: Solution[];
}

export default function OfferingDirectory({ eyebrow, heading, title, description, offerings }: OfferingDirectoryProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={heading}
        description={description}
        crumbs={[{ label: title }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <FadeUp>
            <Accordion
              defaultOpenId={offerings[0]?.id}
              items={offerings.map((sol) => ({
                id: sol.id,
                title: sol.title,
                summary: sol.tagline,
                meta: `${sol.features.length} deliverables`,
                content: (
                  <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-6">
                      <p className="text-base leading-relaxed text-[#5B6B80]">
                        {sol.overview.description ?? sol.description}
                      </p>
                      {sol.outcomes.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {sol.outcomes.slice(0, 2).map((o) => (
                            <li
                              key={o}
                              className="rounded-full border border-[#2F6199]/25 px-3 py-1 text-xs font-medium text-[#2F6199]"
                            >
                              {o}
                            </li>
                          ))}
                        </ul>
                      )}
                      <Link
                        href={getOfferingPath(sol)}
                        className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2F6199] hover:text-[#F99F33]"
                      >
                        {sol.overview.linkLabel}
                        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                      </Link>
                    </div>
                    <div className="lg:col-span-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
                        What we deliver
                      </p>
                      <ul className="mt-3 border-t border-[#0B1F3A]/15">
                        {sol.features.map((feature) => (
                          <li
                            key={feature.title}
                            className="flex items-start gap-3 border-b border-[#0B1F3A]/10 py-3 text-sm text-[#0B1F3A]"
                          >
                            <span className="mt-2.5 h-px w-4 shrink-0 bg-[#F99F33]" />
                            {feature.overviewTitle ?? feature.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ),
              }))}
            />
          </FadeUp>
        </div>
      </section>
    </>
  );
}
