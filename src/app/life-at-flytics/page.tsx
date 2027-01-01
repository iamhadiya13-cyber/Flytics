import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import {
  BookOpen, Coffee, Cpu, FlaskConical, GraduationCap, HandHeart, Handshake,
  MessagesSquare, PartyPopper, Presentation, Scale, Sparkles, Sprout, Trophy,
  UsersRound, Utensils, type LucideIcon,
} from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";
import Card from "@/components/ui/Card";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata = {
  title: "Life@Flytics",
  description: "Explore life at Flytics, where engineers and analysts learn from each other, solve data challenges together and celebrate team achievements.",
  alternates: { canonical: "/life-at-flytics" },
};

const culture = [
  {
    icon: MessagesSquare,
    title: "Share your ideas",
    text: "From your first project, we welcome your questions and suggestions. A fresh perspective can change how the whole team approaches a problem.",
  },
  {
    icon: GraduationCap,
    title: "Develop your skills",
    text: "Learn a new tool alongside a colleague, share what you discover and use dedicated study time to prepare for a sponsored certification.",
  },
  {
    icon: Coffee,
    title: "Get to know your colleagues",
    text: "A conversation over coffee can introduce you to someone from another team. Shared interests often turn those introductions into lasting friendships.",
  },
];

const learning = [
  { icon: Presentation, title: "Knowledge Sharing", text: "Walk colleagues through a project and share what worked, what didn’t and why." },
  { icon: Cpu, title: "Technology Exploration", text: "Try new cloud and AI tools to see where they can improve the way we work with data." },
  { icon: BookOpen, title: "Skill Development", text: "Build technical skills and practise explaining complex findings to business teams." },
  { icon: FlaskConical, title: "Practical Learning", text: "Test a new idea on a real business problem and use the results to refine it." },
];

const wellbeing = [
  { icon: Scale, title: "Work-Life Balance", text: "Plan work together with respect for each other’s time outside the office." },
  { icon: Handshake, title: "Mutual Respect", text: "Listen to different perspectives and give thoughtful feedback." },
  { icon: Sprout, title: "Personal Growth", text: "Make space for individual goals and recognise progress along the way." },
  { icon: HandHeart, title: "Supportive Environment", text: "Check in with colleagues and offer a hand when workloads get heavy." },
];

const moments = [
  {
    photo: "team-lunch",
    icon: Utensils,
    title: "Team lunches",
    text: "Sharing a meal gives us time to catch up with colleagues we rarely work with and swap recommendations for the next team lunch.",
  },
  {
    photo: "celebrations",
    icon: PartyPopper,
    title: "Birthdays and festivals",
    text: "Celebrating birthdays and sharing festival traditions gives everyone a chance to learn about each other’s lives beyond work.",
  },
  {
    photo: "milestones",
    icon: Trophy,
    title: "Team achievements",
    text: "When your first dashboard goes live or you earn a certification, the colleagues who helped you along the way celebrate with you.",
  },
];

function TeamPhoto({ name, alt, icon: Icon, wide = false }: {
  name: string;
  alt: string;
  icon: LucideIcon;
  wide?: boolean;
}) {
  // Add photos to public/life-at-flytics before building. Each slot works independently.
  const file = ["webp", "jpg", "jpeg", "png"]
    .map((extension) => `${name}.${extension}`)
    .find((filename) => existsSync(path.join(process.cwd(), "public", "life-at-flytics", filename)));

  return (
    <div className="relative isolate grid aspect-video place-items-center overflow-hidden bg-[#E8F1FA]">
      {file ? (
        <Image
          src={`/life-at-flytics/${file}`}
          alt={alt}
          fill
          sizes={wide ? "(min-width: 1200px) 536px, (min-width: 1024px) 46vw, 100vw" : "(min-width: 1200px) 365px, (min-width: 768px) 32vw, 100vw"}
          className="object-cover"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-[#2F6199]">
          <div className="absolute -bottom-1/2 -left-[12%] aspect-square w-1/2 rounded-full bg-[#2F6199]/10" />
          <div className="absolute -right-[8%] -top-1/2 aspect-square w-1/2 rounded-full border-[18px] border-white/45" />
          <div className="relative grid aspect-square h-[50%] place-items-center rounded-[20px] bg-white shadow-sm">
            <Icon className="size-1/2" strokeWidth={1.6} />
            <Sparkles className="absolute -right-[12%] -top-[10%] size-[32%] text-[#F99F33]" />
          </div>
        </div>
      )}
    </div>
  );
}

const everydayLife = [
  { title: "Friendly competition", text: "A quick game brings colleagues from different teams together for a few laughs between projects." },
  { title: "Time to recharge", text: "A short walk, a chat with a colleague or a quiet break can help you return to a challenge with fresh ideas." },
  { title: "Everyday appreciation", text: "We take time to thank the teammate who spotted a missing detail or stayed to explain a difficult concept." },
];

export default function LifeAtFlyticsPage() {
  return (
    <>
      <PageHero
        eyebrow="Inside Flytics"
        title={<>Life@<span className="text-[#72A6D9]">Flytics</span></>}
        description="At Flytics, engineers, analysts and business specialists work side by side. We share what we learn, help each other solve challenging problems and celebrate the results together."
        crumbs={[{ label: "About", href: "/about" }, { label: "Life@Flytics" }]}
      />
      <section className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 lg:py-20">
        <SectionHeader eyebrow="Our culture" title="Working and growing together" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {culture.map(({ icon: Icon, title, text }) => (
            <Card key={title} hover={false} className="md:subgrid-rows-3">
              <span className="grid size-12 place-items-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
                <Icon aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-[#0B1F3A]">{title}</h3>
              <p className="mt-3 leading-relaxed text-[#5B6B80]">{text}</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="border-y border-[#E3ECF5] bg-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-14 md:px-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeader eyebrow="Collaboration" title="How we solve problems as a team" />
          <div className="space-y-4 border-l-2 border-[#F99F33] pl-6 leading-relaxed text-[#5B6B80]">
            <p>When a sales report looks wrong, an analyst might spot a sudden change in the numbers. An engineer can trace it back to the source, while a business specialist checks how the team counts returns.</p>
            <p>Working through the question together helps us understand each other’s work and catch similar issues earlier next time.</p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 lg:py-20">
        <SectionHeader
          eyebrow="Learning & Innovation"
          title="Learning Today. Building Tomorrow."
          description="At Flytics, learning is part of everyday work. We encourage curiosity, knowledge sharing and exploring new possibilities in data, cloud and artificial intelligence."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-4">
          {learning.map(({ icon: Icon, title, text }) => (
            <Card key={title} hover={false} className="sm:subgrid-rows-3">
              <span className="grid size-12 place-items-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
                <Icon aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-[#0B1F3A]">{title}</h3>
              <p className="mt-3 leading-relaxed text-[#5B6B80]">{text}</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] border-t border-[#E3ECF5] px-4 py-16 md:px-8 lg:py-20">
        <SectionHeader eyebrow="Team celebrations" title="Moments that bring us together" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {moments.map(({ photo, icon, title, text }) => (
            <Card key={photo} hover={false} className="overflow-hidden p-0 md:subgrid-rows-3">
              <TeamPhoto name={photo} alt={title} icon={icon} />
              <div className="p-6 md:subgrid-rows-2">
                <h3 className="text-xl font-bold text-[#0B1F3A]">{title}</h3>
                <p className="mt-3 leading-relaxed text-[#5B6B80]">{text}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
      <section className="border-y border-[#E3ECF5] bg-white text-[#0B1F3A]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-16 md:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeader eyebrow="Everyday life" title="Good energy belongs at work" />
            <div className="mt-7 overflow-hidden rounded-2xl">
              <TeamPhoto name="team-life" alt="The Flytics team spending time together" icon={UsersRound} wide />
            </div>
          </div>
          <ul className="divide-y divide-[#E3ECF5]">
            {everydayLife.map(({ title, text }, index) => (
              <li key={title} className="flex gap-5 py-5 first:pt-0 last:pb-0">
                <span aria-hidden="true" className="pt-1 font-semibold text-[#F99F33]">0{index + 1}</span>
                <div>
                  <h3 className="text-xl font-bold text-[#0B1F3A]">{title}</h3>
                  <p className="mt-2 leading-relaxed text-[#5B6B80]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-4 py-16 md:px-8 lg:py-20">
        <SectionHeader
          eyebrow="Employee Wellbeing"
          title="A Workplace Where People Thrive"
          description="We believe a positive work environment helps people stay motivated, connected and confident in what they do."
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 min-[75rem]:grid-cols-4">
          {wellbeing.map(({ title, icon: Icon, text }, index) => (
            <li key={title} className="sm:subgrid-rows-3">
              <FadeUp className="h-full sm:subgrid-rows-3" delay={index * 0.08}>
                <Card className="flex h-full min-h-48 flex-col sm:min-h-52 sm:subgrid-rows-3 lg:p-7" hover={false}>
                  <span className="mb-5 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl leading-snug font-bold text-[#0B1F3A]">{title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{text}</p>
                </Card>
              </FadeUp>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
