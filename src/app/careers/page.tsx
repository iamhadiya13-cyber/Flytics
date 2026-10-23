import type { Metadata } from "next";
import { jobs } from "@/content/jobs";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import CTABand from "@/components/sections/CTABand";
import Accordion from "@/components/ui/Accordion";
import FadeUp from "@/components/motion/FadeUp";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers | Join the Engineering Practice at Flytics",
  description:
    "Explore open roles in data engineering, cloud architecture, and analytics consulting at Flytics.",
};

const perks = [
  {
    title: "High-impact engineering",
    description: "Work on large data estates for global enterprises, not trivial CRUD apps.",
  },
  {
    title: "Continuous certification",
    description: "Sponsored platform certifications with dedicated study time.",
  },
  {
    title: "Fair, transparent pay",
    description: "Competitive base pay, performance rewards and family health coverage.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build the future of enterprise data with us."
        description="We are data engineers, cloud architects and analytics leaders tackling high-consequence business problems."
        crumbs={[{ label: "Careers" }]}
      >
        <Button href="/careers/apply" variant="primary" size="lg">
          Apply now
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button href="#roles" variant="primary" size="lg">
          See open roles
          <ArrowRight className="h-4 w-4" />
        </Button>
      </PageHero>

      {/* Perks: three open columns */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Why Flytics" title="Room to grow, work that matters" />
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {perks.map((perk, idx) => (
              <FadeUp key={perk.title} delay={idx * 0.1}>
                <p className="font-[family-name:var(--font-sora)] text-5xl font-extrabold text-[#F99F33]/70">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 border-t border-[#0B1F3A]/15 pt-4 font-[family-name:var(--font-sora)] text-xl font-bold text-[#0B1F3A]">
                  {perk.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5B6B80]">{perk.description}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles: hairline rows */}
      <section id="roles" className="bg-[#F7FAFD] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader
            eyebrow="Open roles"
            title="Current openings"
            description="Find your next challenge in our engineering and consulting practices."
          />
          <FadeUp className="mt-14">
            <Accordion
              items={jobs.map((job) => ({
                id: job.id,
                title: job.title,
                summary: `${job.location}`,
                meta: `${job.department} · ${job.type}`,
                content: (
                  <div className="grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <p className="text-base leading-relaxed text-[#5B6B80]">{job.description}</p>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
                        Requirements
                      </p>
                      <ul className="mt-3 space-y-1.5 text-sm text-[#0B1F3A]">
                        {job.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-2.5">
                            <span className="mt-2.5 h-px w-4 shrink-0 bg-[#F99F33]" />
                            {req}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6">
                        <Button href={"/careers/apply?role=" + job.slug} variant="primary" size="sm" className="font-bold">
                          Apply
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ),
              }))}
            />
          </FadeUp>
        </div>
      </section>

      <CTABand />
    </>
  );
}
