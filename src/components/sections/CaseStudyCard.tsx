import { caseStudies } from "@/content/case-studies";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

/** Featured case study. */
export default function CaseStudyCard() {
  const featured = caseStudies[0];

  return (
    <section className="relative overflow-hidden bg-[#071A33] py-20 text-white lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[460px] w-[460px] rounded-full bg-[#2F6199]/40 blur-[130px]"
      />
      <div className="relative mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          invert
          eyebrow="Proven impact"
          title="Earlier supply chain reporting"
          description="How teams can get inventory reports ready sooner."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Outcome */}
          <FadeUp className="lg:col-span-5">
            <p className="font-[family-name:var(--font-sora)] text-[clamp(5rem,12vw,9rem)] font-extrabold leading-none text-gradient-brand">
              Earlier
            </p>
            <p className="mt-4 font-[family-name:var(--font-sora)] text-xl font-semibold">
              Inventory reporting
            </p>
            <p className="mt-2 max-w-xs text-sm text-white/60">
              Focus on the data loads that delay decisions.
            </p>
          </FadeUp>

          {/* story */}
          <FadeUp delay={0.1} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72A6D9]">
              {featured.industry}
            </p>
            <h3 className="mt-4 font-[family-name:var(--font-sora)] text-2xl font-bold leading-tight sm:text-3xl">
              {featured.title}
            </h3>

            <div className="mt-8 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#F99F33]">Problem</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{featured.challenge}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#F99F33]">Approach</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{featured.solution}</p>
              </div>
            </div>

            <ul className="mt-8 space-y-2 border-t border-white/15 pt-6 text-sm text-white/85">
              {featured.results.slice(0, 3).map((res) => (
                <li key={res} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F99F33]" />
                  {res}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={`/case-studies/${featured.slug}`} variant="primary" size="md" className="font-bold">
                Read the full case study
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="/case-studies"
                variant="ghost"
                size="md"
                className="border-white/30 text-white hover:bg-white/10"
              >
                All projects
              </Button>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
