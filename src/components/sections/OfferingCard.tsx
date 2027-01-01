import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import Card from "@/components/ui/Card";
import { getOfferingPath } from "@/content/solutions";
import type { Solution } from "@/types/content";

export default function OfferingCard({ offering, icon: Icon }: { offering: Solution; icon: LucideIcon }) {
  const { title, homepageSummary, description } = offering;

  return (
    <Card className="flex h-full flex-col sm:subgrid-rows-4">
      <span className="mb-5 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </span>
      <h3 className="text-xl leading-snug font-bold text-[#0B1F3A]">{title}</h3>
      <p className="mt-2 mb-5 text-base leading-relaxed text-[#5B6B80]">{homepageSummary ?? description}</p>
      <Link
        href={getOfferingPath(offering)}
        aria-label={`Learn more about ${title}`}
        className="group mt-auto inline-flex w-fit items-center gap-2 text-sm font-bold text-[#2F6199] hover:text-[#1B3F6B]"
      >
        Learn more
        <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    </Card>
  );
}
