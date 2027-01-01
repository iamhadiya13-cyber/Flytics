import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ChartNoAxesCombined, Cloud, Compass, Handshake, Headset,
  Network, ShieldCheck, Target, Users, Workflow,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import PartnerStrip from "@/components/sections/PartnerStrip";
import ContactCta from "@/components/layout/ContactCta";
import AboutCards from "./AboutCards";

const introduction = "We turn scattered information into reliable data foundations, so your business can act faster, cut manual effort and decide with confidence.";

export const metadata: Metadata = {
  title: "About Us",
  description: introduction,
  alternates: { canonical: "/about" },
};

const identity = [
  {
    title: "Why we exist",
    icon: Compass,
    description: "No business should have to make important decisions in the dark. Strong data foundations lead to strong business decisions.",
  },
  {
    title: "How we work",
    icon: Handshake,
    description: "We start with your questions, not the technology, and stay with you from the first review to ongoing support.",
  },
  {
    title: "What we do",
    icon: Workflow,
    description: "We use cloud, data engineering, integration, analytics and AI to connect your data and automate reporting. A retailer, for example, can spot low stock by location and restock before sales are lost.",
  },
];

const direction = [
  {
    title: "Vision",
    icon: Compass,
    description: "To be the most trusted data and AI partner for enterprises, where every business decision is guided by reliable data, made with confidence and turned into lasting growth across India, the GCC and beyond.",
  },
  {
    title: "Mission",
    icon: Target,
    description: "To help enterprises turn scattered data into confident decisions by building strong data foundations, connecting systems and applying analytics and AI that simplify operations, reduce manual effort and deliver measurable business value.",
  },
];

const commitments = [
  {
    title: "Customer Centricity",
    icon: Handshake,
    description: "We focus on your business priorities first, then choose the right tools.",
  },
  {
    title: "Ownership",
    icon: Users,
    description: "We document what we build and train your team to run it confidently.",
  },
  {
    title: "Reliability & Excellence",
    icon: ShieldCheck,
    description: "We test data quality and build dependable systems for everyday decisions.",
  },
];

const advantages = [
  {
    title: "End-to-End Expertise",
    icon: ChartNoAxesCombined,
    description: "Engineering, dashboards, integration and AI from one team, with no vendor juggling.",
  },
  {
    title: "Built Around Your Industry",
    icon: Target,
    description: "Solutions shaped around how you work, from manufacturing and retail to finance and hospitality.",
  },
  {
    title: "Future-Ready Technology",
    icon: Cloud,
    description: "Leading data and AI platforms, chosen to scale with your needs.",
  },
  {
    title: "Connected Systems",
    icon: Network,
    description: "Information flows across applications, reducing re-entry and reporting delays.",
  },
  {
    title: "Ongoing Support",
    icon: Headset,
    description: "Fixes, updates and improvements as your business changes.",
  },
];

const container = "mx-auto max-w-[1200px] px-4 md:px-8";
const threeCards = "mt-8 grid gap-5 sm:grid-cols-3";
const section = "border-t border-[#E3ECF5] bg-white py-14 lg:py-16";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Making Better Decisions Easier"
        description={introduction}
        crumbs={[{ label: "About Us" }]}
      />

      <section id="who-we-are" className="scroll-mt-28 bg-white py-14 lg:py-16">
        <div className={container}>
          <SectionHeader
            eyebrow="Who We Are"
            title="Your Trusted Data & AI Partner"
            description="We are data engineers, analysts and industry specialists who help enterprises turn data into measurable business value."
          />
          <AboutCards items={identity} className={threeCards} />
          <Link href="/life-at-flytics" className="mt-6 inline-flex items-center gap-2 font-bold text-[#2F6199] hover:text-[#1B3F6B]">
            Explore Life@Flytics
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <SectionHeader title="Vision & Mission" />
          <AboutCards items={direction} className="mt-8 grid gap-5 sm:grid-cols-2" />
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <SectionHeader
            eyebrow="Our Commitments"
            title="What You Can Count On"
            description="Clear priorities, accountable delivery and solutions your teams can rely on."
          />
          <AboutCards items={commitments} className={threeCards} />
        </div>
      </section>

      <section aria-label="Why Choose Flytics" className="border-t border-[#E3ECF5] bg-[#F6F9FC] py-14 lg:py-16">
        <div className={`${container} grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12`}>
          <SectionHeader
            eyebrow="Why Choose Flytics"
            title="One Partner for Your Data Journey"
            description="Fewer handoffs, clearer accountability and solutions that grow with your business."
            className="[&>h2]:max-w-none"
          />
          <ul className="divide-y divide-[#E3ECF5] rounded-2xl border border-[#E3ECF5] bg-white px-4 shadow-sm sm:px-6">
            {advantages.map(({ title, description, icon: Icon }) => (
              <li key={title} className="flex items-start gap-3 py-4 sm:gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold leading-snug text-[#0B1F3A]">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-[#5B6B80]">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PartnerStrip description="We work with leading technology partners to deliver reliable, scalable data and AI solutions." />
      <div className="bg-white px-4 py-8 text-center">
        <ContactCta label="Have a data challenge? Let's talk." />
      </div>
    </>
  );
}
