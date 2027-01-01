"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { DraftingCompass, Rocket, SlidersHorizontal, Target } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";

const steps = [
  {
    title: "Frame the Problem",
    icon: Target,
    summary: "Work with your business teams to pinpoint key challenges and agree on how success will be measured.",
    description:
      "We sit down with your team to review current roadblocks, audit Oracle data assets, and define clear business metrics.",
  },
  {
    title: "Architecture Planning",
    icon: DraftingCompass,
    summary: "Assess your current data systems and design a clear roadmap to bring the right data together for better decisions.",
    description:
      "We examine existing Oracle databases, evaluate pipeline health, and plan secure Databricks ingestion methods.",
  },
  {
    title: "Modeling and Refinement",
    icon: SlidersHorizontal,
    summary: "Build data models around your business goals, then test and refine them so you get insights you can trust.",
    description:
      "We write clean transformation logic in Delta Live Tables and validate data accuracy.",
  },
  {
    title: "Deployment and Handover",
    icon: Rocket,
    summary: "Deploy your solution and equip your team to run it confidently.",
    description:
      "We deliver clear dashboards in Oracle Analytics Cloud, document the architecture, and hand over a self-sustaining system.",
  },
];

interface ProcessTimelineProps {
  title: string;
  eyebrow?: string;
  description?: string;
  compact?: boolean;
}

export default function ProcessTimeline({ title, eyebrow, description, compact = false }: ProcessTimelineProps) {
  return (
    <section className={`border-t border-[#E3ECF5] bg-white ${compact ? "pt-9 pb-16 lg:pt-12 lg:pb-20" : "py-20 lg:py-28"}`}>
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description ?? (compact ? undefined : "The same four steps on every engagement, so results are predictable.")}
        />
        {compact ? <ProcessSteps /> : <Timeline />}
      </div>
    </section>
  );
}

function ProcessSteps() {
  return (
    <ol className="mt-10 grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-4">
      {steps.map(({ title, icon: Icon, summary }, index) => (
        <li key={title} className="sm:subgrid-rows-3">
          <FadeUp className="h-full sm:subgrid-rows-3" delay={index * 0.08}>
            <Card className="flex h-full min-h-48 flex-col sm:min-h-52 sm:subgrid-rows-3 lg:p-7" hover={false}>
              <span className="mb-5 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </span>
              <h3 className="text-xl leading-snug font-bold text-[#0B1F3A]">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{summary}</p>
            </Card>
          </FadeUp>
        </li>
      ))}
    </ol>
  );
}

function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.6 });

  return (
    <div ref={ref} className="relative mt-16 lg:mt-20">
      <div className="absolute bottom-2 left-[19px] top-2 w-px bg-[#0B1F3A]/12 lg:left-1/2" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: draw }}
        className="absolute bottom-2 left-[19px] top-2 w-[2px] origin-top bg-gradient-to-b from-[#72A6D9] to-[#F99F33] lg:left-1/2"
      />
      <ol className="space-y-14 lg:space-y-20">
        {steps.map(({ title, icon: Icon, description }, index) => (
          <li key={title} className="relative grid grid-cols-[40px_1fr] gap-x-6 lg:grid-cols-2 lg:gap-x-24">
            <span className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F99F33] bg-white text-[#2F6199] lg:left-1/2 lg:-translate-x-1/2">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <FadeUp
              className={`col-start-2 row-start-1 ${
                index % 2 ? "lg:col-start-2" : "lg:col-start-1 lg:text-right"
              }`}
            >
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#2F6199]">Step {index + 1}</p>
              <h3 className="font-[family-name:var(--font-sora)] text-2xl font-bold text-[#0B1F3A] sm:text-3xl">{title}</h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-[#5B6B80] lg:inline-block">{description}</p>
            </FadeUp>
          </li>
        ))}
      </ol>
    </div>
  );
}
