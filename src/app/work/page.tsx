import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABand from "@/components/sections/CTABand";
import FadeUp from "@/components/motion/FadeUp";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Studies | Client Case Studies",
  description:
    "How we help enterprises modernize their data infrastructure using Databricks and Oracle.",
};

const formula = [
  { title: "The Challenge", text: "What was broken or inefficient?" },
  { title: "The Solution", text: "How Flytics built the Databricks/Oracle pipeline." },
  { title: "The Result", text: "Metrics and outcomes." },
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Client Case Studies"
        description="How we help enterprises modernize their data infrastructure using Databricks and Oracle."
        crumbs={[{ label: "Case Studies" }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="How each story is told" title="Challenge, solution, result" />

          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {formula.map((f, idx) => (
              <FadeUp key={f.title} delay={idx * 0.1}>
                <p className="font-[family-name:var(--font-sora)] text-5xl font-extrabold text-[#F99F33]/70">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 border-t border-[#0B1F3A]/15 pt-4 font-[family-name:var(--font-sora)] text-xl font-bold text-[#0B1F3A]">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5B6B80]">{f.text}</p>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="mt-16 flex flex-col items-start gap-6 border-t border-[#0B1F3A]/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg text-[#0B1F3A]">Our first published case studies are coming soon.</p>
            <Button href="/contact" variant="primary" size="md">
              Contact us
              <ArrowRight className="h-4 w-4" />
            </Button>
          </FadeUp>
        </div>
      </section>

      <CTABand />
    </>
  );
}
