import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABand from "@/components/sections/CTABand";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Pragmatic Data Engineering",
  description:
    "We build clean, secure, and quiet infrastructure that gives leadership total clarity over their operations.",
};

const commitments = [
  {
    title: "Engineering First",
    description:
      "We prioritize stable code, secure architectures, and verifiable data over short-term shortcuts.",
  },
  {
    title: "Built on Industry Standards",
    description:
      "By specializing strictly in Databricks and Oracle ecosystems, we ensure your data stack is enterprise-ready, compliant, and scalable.",
  },
  {
    title: "Complete System Handover",
    description:
      "We do not build black boxes. Every system we deploy comes with thorough documentation and team training so you maintain complete ownership of your data.",
  },
];

const partners = [
  { name: "Databricks", src: "/partners/databricks.svg" },
  { name: "Oracle", src: "/partners/oracle.svg" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Pragmatic data engineering for growing enterprises."
        description="We build clean, secure, and quiet infrastructure that gives leadership total clarity over their operations."
        crumbs={[{ label: "About" }]}
      />

      {/* Story & philosophy */}
      <section id="who-we-are" className="scroll-mt-28 bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 md:px-8 lg:grid-cols-12">
          <FadeUp className="lg:col-span-4">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
              <span className="h-px w-10 bg-[#F99F33]" />
              Our story
            </p>
            <h2 className="mt-5 font-[family-name:var(--font-sora)] text-3xl font-bold leading-tight text-[#0B1F3A] lg:text-4xl">
              Structure, not more data.
            </h2>
          </FadeUp>
          <FadeUp delay={0.1} className="space-y-6 text-[1.0625rem] leading-[1.8] text-[#5B6B80] lg:col-span-8">
            <p>
              Many organizations struggle not from a lack of data, but from a lack of structure.
              Information remains trapped in legacy databases, reports take days to compile manually,
              and leadership is forced to make critical decisions based on outdated metrics.
            </p>
            <p>
              Flytics was founded to solve this problem. As certified Databricks and Oracle partners,
              we focus on building quiet, reliable data infrastructure. We do not build flashy, overly
              complex systems that break when your team scales. Instead, we build automated pipelines,
              clean governance models, and straightforward analytics dashboards that run predictably in
              the background.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Core commitments */}
      <section id="story" className="scroll-mt-28 bg-[#F7FAFD] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Our Core Commitments" title="How we build" />
          <FadeUp className="mt-14">
            <Accordion
              defaultOpenId={commitments[0].title}
              items={commitments.map((c) => ({
                id: c.title,
                title: c.title,
                content: <p className="max-w-3xl text-base leading-relaxed">{c.description}</p>,
              }))}
            />
          </FadeUp>
        </div>
      </section>

      {/* Partners + leadership link */}
      <section id="partners" className="scroll-mt-28 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader
            eyebrow="Partners"
            title="Certified on Databricks and Oracle"
            description="Built on the platforms enterprises already trust."
          />
          <FadeUp className="mt-14 grid grid-cols-1 items-center gap-10 border-t border-[#0B1F3A]/15 pt-12 sm:grid-cols-2">
            {partners.map((p) => (
              <div key={p.name} className="flex justify-center">
                <Image
                  src={p.src}
                  alt={p.name}
                  width={180}
                  height={40}
                  className="h-10 w-[180px] object-contain opacity-80 transition-opacity duration-500 hover:opacity-100"
                />
              </div>
            ))}
          </FadeUp>
          <FadeUp className="mt-12 flex justify-center">
            <Button href="/leadership" variant="secondary" size="lg">
              Meet the leadership
              <ArrowRight className="h-4 w-4" />
            </Button>
          </FadeUp>
        </div>
      </section>

      <CTABand />
    </>
  );
}
