import type { Metadata } from "next";
import { ChartNoAxesCombined, Cloud, Cpu, Database, Globe, Network, Workflow } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import AboutCards from "../AboutCards";

const introduction = "Flytics is a data and AI company headquartered in Ahmedabad, India, serving clients across Asia-Pacific, Europe, the Middle East and North America. What began with Oracle analytics in 2022 has grown into data engineering, cloud and AI services.";

export const metadata: Metadata = {
  title: "Our Journey",
  description: introduction,
  alternates: { canonical: "/about/our-journey" },
};

const focusAreas = [
  {
    title: "Data Engineering & Integration",
    icon: Network,
    description: "Connect your systems and bring data together for reliable reporting.",
  },
  {
    title: "Analytics & Insights",
    icon: ChartNoAxesCombined,
    description: "Turn everyday data into clear dashboards and practical recommendations.",
  },
  {
    title: "Cloud Platforms",
    icon: Cloud,
    description: "Build and modernize your data solutions on Databricks, AWS, Oracle Cloud and Snowflake.",
  },
  {
    title: "AI & Machine Learning",
    icon: Cpu,
    description: "Predict outcomes, automate routine decisions and plan with confidence.",
  },
];

const milestones = [
  { year: "2022", icon: Database, description: "Started Oracle analytics services and successfully completed 2 projects." },
  { year: "2023", icon: ChartNoAxesCombined, description: "Streamlined our Oracle services and successfully completed 4 projects." },
  { year: "2024", icon: Cloud, description: "Launched Azure and Snowflake services and successfully completed 7 projects." },
  { year: "2025", icon: Globe, description: "Enhanced our AI and machine learning services and expanded our market focus in EMEA and APAC." },
  { year: "2026–2027", icon: Workflow, description: "Working with AWS, Fivetran and Databricks to automate data movement, modernize data platforms and support AI-driven solutions." },
];

export default function OurJourneyPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Journey"
        title="From Oracle Analytics to AI-Driven Decisions"
        crumbs={[{ label: "About Us", href: "/about" }, { label: "Our Journey" }]}
      />

      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader title="Introduction" />
          <div className="mt-5 max-w-4xl space-y-4 text-base leading-relaxed text-[#5B6B80]">
            <p>{introduction}</p>
            <p>
              We work with industries including retail, healthcare, manufacturing, energy and logistics.
              Our focus is simple: understand your business goals, bring your data together and help
              your teams automate work, control costs and make better decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E3ECF5] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader title="Our Focus" />
          <AboutCards items={focusAreas} className="mt-8 grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-4" />
        </div>
      </section>

      <section aria-label="Our Milestones" className="border-t border-[#E3ECF5] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader title="Our Milestones" />
          <ol role="list" className="relative mt-9 grid gap-7 lg:mt-12 lg:grid-cols-5 lg:gap-0 lg:before:absolute lg:before:inset-x-[10%] lg:before:top-2 lg:before:h-px lg:before:bg-[#A7BDD3]">
            {milestones.map(({ year, description, icon: Icon }) => (
              <li key={year} className="group relative min-w-0 pl-8 before:absolute before:top-2 before:-bottom-9 before:left-[7.5px] before:w-px before:bg-[#A7BDD3] last:before:hidden lg:px-3 lg:pt-[8.5rem] lg:even:pt-[4.5rem] lg:text-center lg:before:hidden">
                <span aria-hidden="true" className="absolute left-0 top-0 size-4 rounded-full bg-[#2F6199] ring-4 ring-white lg:left-1/2 lg:-translate-x-1/2" />
                <span aria-hidden="true" className="absolute left-1/2 top-4 hidden h-28 w-px bg-[#A7BDD3] lg:block lg:group-even:h-12" />
                <div>
                  <h3 className="text-2xl font-bold leading-snug tracking-tight text-[#0B1F3A]">{year}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{description}</p>
                  <span className="mt-4 inline-flex size-12 items-center justify-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
