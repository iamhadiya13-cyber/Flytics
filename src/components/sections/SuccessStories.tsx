import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/content/case-studies";

export default function SuccessStories() {
  const featured = caseStudies[0];

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Our Success Stories"
          title="Results our Clients Can See"
          description="Discover how we've helped businesses solve data challenges and make better decisions."
        />
        <FadeUp className="mt-10">
          <div className="border-l-2 border-[#F99F33] pl-6 sm:pl-10">
            <h3 className="text-xl font-semibold text-[#0B1F3A]">{featured.title}</h3>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#5B6B80]">
              {featured.results.join(" ")}
            </p>
          </div>
          <Link
            href="/case-studies"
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
