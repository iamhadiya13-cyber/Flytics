import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CareerApplyForm from "@/components/sections/CareerApplyForm";
import FadeUp from "@/components/motion/FadeUp";

export const metadata: Metadata = {
  title: "Apply | Careers at Flytics",
  description: "Apply for a role at Flytics, or send an open application to our data engineering and analytics teams.",
};

const steps = [
  "Our hiring team reads every application.",
  "Shortlisted candidates get a short intro call.",
  "A technical conversation with the team you would join.",
  "Offer and onboarding.",
];

export default function ApplyPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Apply to join Flytics."
        description="Tell us about yourself and the role that interests you. No role listed that fits? Send an open application."
        crumbs={[{ label: "Careers", href: "/careers" }, { label: "Apply" }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-4 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CareerApplyForm />
          </div>

          <aside className="space-y-12 lg:col-span-5 lg:pl-8">
            <FadeUp>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
                <span className="h-px w-10 bg-[#F99F33]" />
                Hiring process
              </p>
              <ol className="mt-6 space-y-6">
                {steps.map((step, i) => (
                  <li key={step} className="flex gap-5 border-t border-[#0B1F3A]/15 pt-5">
                    <span className="font-[family-name:var(--font-sora)] text-2xl font-extrabold text-[#F99F33]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-[#0B1F3A]">{step}</span>
                  </li>
                ))}
              </ol>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="text-sm leading-relaxed text-[#5B6B80]">
                Looking to work with us as a client instead?{" "}
                <Link href="/contact" className="link-underline font-bold text-[#2F6199]">
                  Request a business assessment
                </Link>
                .
              </p>
            </FadeUp>
          </aside>
        </div>
      </section>
    </>
  );
}
