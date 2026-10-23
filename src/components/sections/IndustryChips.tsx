import Link from "next/link";
import { industries } from "@/content/industries";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

/** Big typographic list, no tiles. Name grows an underline and arrow on hover. */
export default function IndustryChips() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Industries"
          title="Built for the realities of your sector"
          description="Regulation, telemetry and supply chains look different in every industry. Our designs start there."
        />

        <FadeUp className="mt-14 grid gap-x-16 md:grid-cols-2">
          {industries.map((ind, i) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group flex items-start justify-between gap-6 border-t border-[#0B1F3A]/15 py-8 last:border-b md:[&:nth-last-child(2)]:border-b"
            >
              <div className="max-w-md">
                <span className="text-xs font-semibold text-[#F99F33]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-sora)] text-2xl font-bold text-[#0B1F3A] lg:text-3xl">
                  <span className="bg-[linear-gradient(#F99F33,#F99F33)] bg-[length:0%_3px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[length:100%_3px]">
                    {ind.title}
                  </span>
                </h3>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#5B6B80]">
                  {ind.description}
                </p>
              </div>
              <ArrowRight className="mt-8 h-6 w-6 shrink-0 text-[#2F6199] transition-all duration-500 group-hover:translate-x-2 group-hover:text-[#F99F33]" />
            </Link>
          ))}
        </FadeUp>
      </div>
    </section>
  );
}
