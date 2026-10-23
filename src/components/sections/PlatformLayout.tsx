import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import CTABand from "@/components/sections/CTABand";
import Accordion from "@/components/ui/Accordion";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

interface PlatformLayoutProps {
  name: string;
  logoSrc: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  highlights: { title: string; text: string }[];
  sectionTitle: string;
  sectionDescription: string;
  services: { title: string; description: string }[];
}

/** Shared no-box layout for /platforms/oracle and /platforms/databricks. */
export default function PlatformLayout({
  name,
  logoSrc,
  eyebrow,
  title,
  description,
  ctaLabel,
  highlights,
  sectionTitle,
  sectionDescription,
  services,
}: PlatformLayoutProps) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        crumbs={[{ label: "Platforms", href: "/platforms" }, { label: name }]}
        aside={
          <span className="inline-flex items-center rounded-2xl bg-white px-8 py-6 shadow-xl shadow-black/20">
            <Image
              src={logoSrc}
              alt={`${name} partner`}
              width={220}
              height={48}
              className="h-12 w-[220px] object-contain"
            />
          </span>
        }
      >
        <Button href="/contact" variant="primary" size="lg">
          {ctaLabel}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </PageHero>

      {/* Highlights: three open columns split by hairlines */}
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 md:px-8 md:grid-cols-3 md:gap-0">
          {highlights.map((h, i) => (
            <FadeUp
              key={h.title}
              delay={i * 0.1}
              className="md:border-l md:border-[#0B1F3A]/15 md:px-8 md:first:border-l-0 md:first:pl-0"
            >
              <p className="font-[family-name:var(--font-sora)] text-xl font-bold text-[#0B1F3A]">
                {h.title}
              </p>
              <p className="mt-2 text-sm text-[#5B6B80]">{h.text}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Services: numbered hairline rows */}
      <section className="bg-[#F7FAFD] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <SectionHeader eyebrow="Practice" title={sectionTitle} description={sectionDescription} />
          <FadeUp className="mt-14">
            <Accordion
              defaultOpenId={services[0]?.title}
              items={services.map((svc) => ({
                id: svc.title,
                title: svc.title,
                content: (
                  <p className="max-w-3xl text-base leading-relaxed">{svc.description}</p>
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
