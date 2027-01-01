import { ArrowRight, MapPin } from "lucide-react";
import { jobs } from "@/content/jobs";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Careers",
  description: "Explore open roles in data engineering, cloud architecture, and analytics consulting at Flytics.",
};

const perks = [
  { title: "Enterprise projects", description: "Build data systems that help clients run their businesses." },
  { title: "Professional development", description: "Prepare for sponsored platform certifications with dedicated study time." },
  { title: "Pay and benefits", description: "Receive competitive base pay, performance rewards, and family health coverage." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Join the Flytics team"
        description={metadata.description}
        crumbs={[{ label: "Careers" }]}
      >
        <Button href="/careers/apply?role=open-application" variant="primary" size="lg">
          Send an open application
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Button>
      </PageHero>

      <section id="roles" className="scroll-mt-28 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Open roles" title="Current openings" />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {jobs.map((job) => (
              <Card key={job.id} hover={false} className="flex flex-col gap-4">
                <h3 className="text-xl font-bold text-[#0B1F3A]">{job.title}</h3>
                <p className="flex items-center gap-2 text-sm font-semibold text-[#2F6199]">
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
                  {job.location} · Full-time
                </p>
                <p className="text-base leading-relaxed text-[#5B6B80]">{job.description}</p>
                <details className="text-sm leading-relaxed text-[#0B1F3A]">
                  <summary className="cursor-pointer font-semibold text-[#2F6199]">Requirements</summary>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    {job.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
                  </ul>
                </details>
                <Button href={`/careers/apply?role=${job.slug}`} variant="primary" size="sm" className="mt-auto w-fit">
                  Apply
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E3ECF5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Why Flytics" title="Working with us" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {perks.map((perk) => (
              <Card key={perk.title} hover={false} className="md:subgrid-rows-2">
                <h3 className="text-xl font-bold text-[#0B1F3A]">{perk.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{perk.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
