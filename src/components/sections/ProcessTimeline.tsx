"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import FadeUp from "@/components/motion/FadeUp";
import SectionHeader from "@/components/ui/SectionHeader";

const steps = [
  {
    number: "01",
    title: "Problem Definition",
    description:
      "We sit down with your team to review current roadblocks, audit Oracle data assets, and define clear business metrics.",
  },
  {
    number: "02",
    title: "Architecture Review",
    description:
      "We examine existing Oracle databases, evaluate pipeline health, and plan secure Databricks ingestion methods.",
  },
  {
    number: "03",
    title: "Modeling and Refinement",
    description:
      "We structure the Medallion architecture, write clean transformation logic in Delta Live Tables, and validate accuracy.",
  },
  {
    number: "04",
    title: "Deployment and Handover",
    description:
      "We deliver clear dashboards in Oracle Analytics Cloud, document the architecture, and hand over a self-sustaining system.",
  },
];

/** Vertical timeline: a line draws itself as you scroll. No cards. */
export default function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.6 });

  return (
    <section className="bg-[#F7FAFD] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="How we work"
          title="Our process"
          description="The same four steps on every engagement, so results are predictable."
        />

        <div ref={ref} className="relative mt-16 lg:mt-20">
          {/* rail */}
          <div className="absolute bottom-2 left-[19px] top-2 w-px bg-[#0B1F3A]/12 lg:left-1/2" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: draw }}
            className="absolute bottom-2 left-[19px] top-2 w-[2px] origin-top bg-gradient-to-b from-[#72A6D9] to-[#F99F33] lg:left-1/2"
          />

          <ol className="space-y-14 lg:space-y-20">
            {steps.map((step, idx) => {
              const right = idx % 2 === 1;
              return (
                <li key={step.number} className="relative grid grid-cols-[40px_1fr] gap-x-6 lg:grid-cols-2 lg:gap-x-24">
                  {/* node */}
                  <span className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F99F33] bg-[#F7FAFD] font-[family-name:var(--font-sora)] text-xs font-bold text-[#0B1F3A] lg:left-1/2 lg:-translate-x-1/2">
                    {step.number}
                  </span>

                  <FadeUp
                    className={`col-start-2 lg:col-start-auto ${
                      right ? "lg:col-start-2" : "lg:col-start-1 lg:text-right"
                    }`}
                  >
                    <h3 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-[#0B1F3A] sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-md text-base leading-relaxed text-[#5B6B80] lg:inline-block">
                      {step.description}
                    </p>
                  </FadeUp>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
