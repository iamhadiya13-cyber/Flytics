import Link from "next/link";
import { solutions } from "@/content/solutions";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion, { type AccordionItem } from "@/components/ui/Accordion";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

/** Headline rows; the detail unfolds on click (FAQ style). */
export default function SolutionGrid() {
  const items: AccordionItem[] = solutions.map((s) => ({
    id: s.id,
    title: s.title,
    summary: s.tagline,
    content: (
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <p>{s.description}</p>
          <Link
            href={`/solutions/${s.slug}`}
            className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2F6199] transition-colors hover:text-[#F99F33]"
          >
            Explore {s.title}
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
          </Link>
        </div>
        <ul className="space-y-2.5 text-[#0B1F3A]">
          {s.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-3">
              <span className="mt-2.5 h-px w-4 shrink-0 bg-[#F99F33]" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    ),
  }));

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="What we do"
          title="Capabilities built on Databricks and Oracle"
          description="End-to-end data engineering, governance, integration, and predictive machine learning."
        />
        <FadeUp className="mt-14">
          <Accordion items={items} defaultOpenId={solutions[0]?.id} />
        </FadeUp>
      </div>
    </section>
  );
}
