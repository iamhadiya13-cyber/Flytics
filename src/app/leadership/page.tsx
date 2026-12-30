import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import { leaders, leadershipIntro, leadershipValues } from "@/content/leadership";

export const metadata = {
  title: "Leadership",
  description: leadershipIntro,
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="Leadership"
        description={leadershipIntro}
        crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
      />
      <section id="leadership" className="scroll-mt-28 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Executive profiles" title="The people behind Flytics" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {leaders.map((leader) => (
              <Card key={leader.id} hover={false} className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#E8F1FA] text-xl font-bold text-[#2F6199]">
                    {leader.name.split(" ").map((word) => word[0]).join("")}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1F3A]">{leader.name}</h3>
                    <p className="mt-1 text-base font-semibold text-[#2F6199]">{leader.role}</p>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-[#5B6B80]">{leader.bio}</p>
                <div className="mt-auto border-t border-[#E3ECF5] pt-4">
                  <p className="text-sm font-bold text-[#0B1F3A]">Areas of responsibility</p>
                  <p className="mt-1 text-base text-[#5B6B80]">{leader.specialization}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-[#E3ECF5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Principles" title="How we lead" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {leadershipValues.map((value) => (
              <Card key={value.title} hover={false}>
                <h3 className="text-xl font-bold text-[#0B1F3A]">{value.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
