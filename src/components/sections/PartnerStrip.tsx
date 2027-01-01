import Image from "next/image";
import Link from "next/link";
import { getPartners } from "@/content/partners";
import SectionHeader from "@/components/ui/SectionHeader";

export default function PartnerStrip({
  description = "We work with leading technology partners to deliver reliable, scalable data and AI solutions for your business.",
}: { description?: string }) {
  return (
    <section id="partners" className="scroll-mt-28 border-y border-[#E3ECF5] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <SectionHeader
          eyebrow="Our Partners"
          title="Powered by Trusted Technology"
          description={description}
          animate={false}
        />
        <div className="mt-10 grid grid-cols-3 items-center gap-5 sm:gap-10">
          {getPartners().map((partner) => (
            <Link key={partner.id} href="/partnerships" className="mx-auto flex w-full max-w-[180px] justify-center">
              {partner.logo ? (
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={180}
                  height={44}
                  className="h-11 w-full object-contain"
                />
              ) : partner.fallback}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
