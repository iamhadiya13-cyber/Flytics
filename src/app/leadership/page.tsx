import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABand from "@/components/sections/CTABand";
import FadeUp from "@/components/motion/FadeUp";
import { leaders, leadershipIntro, leadershipValues } from "@/content/leadership";

export const metadata: Metadata = {
  title: "Leadership | Flytics",
  description:
    "Engineers, architects, and domain experts dedicated to building practical data infrastructure.",
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Leadership"
        description="Engineers, architects, and domain experts dedicated to building practical data infrastructure."
        crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
      />

      {/* Intro */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <FadeUp>
            <p className="max-w-3xl text-[1.0625rem] leading-[1.8] text-[#5B6B80] lg:text-xl lg:leading-[1.7]">
              {leadershipIntro}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Executive profiles: open rows */}
      <section id="leadership" className="relative scroll-mt-28 overflow-hidden bg-[#0B1F3A] py-20 text-white lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#2F6199]/40 blur-[130px]"
        />
        <div className="relative mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader invert eyebrow="Executive profiles" title="The people behind Flytics" />
          <ul className="mt-14 border-t border-white/15">
            {leaders.map((leader, idx) => (
              <FadeUp key={leader.id} delay={idx * 0.08}>
                <li className="grid grid-cols-12 items-start gap-x-4 gap-y-4 border-b border-white/15 py-10">
                  <span
                    aria-hidden="true"
                    className="col-span-2 flex h-14 w-14 items-center justify-center rounded-full border border-[#F99F33]/70 font-[family-name:var(--font-sora)] text-lg font-bold text-[#F99F33] sm:col-span-1"
                  >
                    {leader.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <div className="col-span-10 sm:col-span-4 sm:pl-4">
                    <h3 className="font-[family-name:var(--font-sora)] text-xl font-bold text-white">
                      {leader.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#F99F33]">{leader.role}</p>
                  </div>
                  <div className="col-span-12 sm:col-span-7">
                    <p className="text-sm leading-relaxed text-white/70">{leader.bio}</p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#72A6D9]">
                      Specialization
                    </p>
                    <p className="mt-1 text-sm text-white">{leader.specialization}</p>
                  </div>
                </li>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* What defines our leadership */}
      <section className="bg-[#F7FAFD] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Principles" title="What defines our leadership" />
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {leadershipValues.map((v, idx) => (
              <FadeUp key={v.title} delay={idx * 0.1}>
                <p className="font-[family-name:var(--font-sora)] text-5xl font-extrabold text-[#F99F33]/70">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 border-t border-[#0B1F3A]/15 pt-4 font-[family-name:var(--font-sora)] text-xl font-bold text-[#0B1F3A]">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5B6B80]">{v.description}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
