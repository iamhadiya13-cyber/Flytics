import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

/**
 * PLACEHOLDER: one sample highlight until full case studies are published.
 * Replace with a 2 to 3 project grid linking to /work/<slug> later.
 */
export default function SuccessStories() {
  return (
    <section className="bg-[#F7FAFD] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Case studies"
          title="Client success stories"
          description="Full case studies are on the way. Here is one highlight."
        />
        <FadeUp className="mt-14">
          <figure className="border-l-2 border-[#F99F33] pl-6 sm:pl-10">
            <blockquote className="max-w-4xl font-[family-name:var(--font-sora)] text-2xl font-semibold leading-snug text-[#0B1F3A] sm:text-3xl">
              &ldquo;Reduced operational reporting cycles from 3 days to real-time for an
              enterprise logistics team using Databricks Delta Live Tables and Oracle
              GoldenGate.&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#5B6B80]">
              Enterprise logistics &middot; Data engineering
            </figcaption>
          </figure>
          <Link
            href="/work"
            className="group mt-10 inline-flex items-center gap-2 text-sm font-bold text-[#2F6199] transition-colors hover:text-[#F99F33]"
          >
            View case studies
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
