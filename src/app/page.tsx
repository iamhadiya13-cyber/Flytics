import Hero from "@/components/sections/Hero";
import PartnerStrip from "@/components/sections/PartnerStrip";
import WhyUs from "@/components/sections/WhyUs";
import Stats from "@/components/sections/Stats";
import SolutionGrid from "@/components/sections/SolutionGrid";
import MigrationDiagram from "@/components/sections/MigrationDiagram";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import CompareSection from "@/components/sections/CompareSection";
import SuccessStories from "@/components/sections/SuccessStories";
import IndustryChips from "@/components/sections/IndustryChips";
import InsightsTeaser from "@/components/sections/InsightsTeaser";
import CTABand from "@/components/sections/CTABand";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Flytics",
    legalName: "Figurative Analytics Pvt. Ltd.",
    url: "https://flyticsglob.com",
    logo: "https://flytics.com/brand/logo_03.png",
    description:
      "Flytics helps accelerating business growth through visual data insights, increase efficiency and gain a greater competitive advantage by leveraging various cloud-based technologies.",
    foundingDate: "2020",
    slogan: "Ease of Business Decision",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "services@flyticsglob.com",
        telephone: "+91-99981-01011",
        areaServed: ["IN", "US", "Global"],
      },
    ],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "C-1305, Ganesh Glory 11, Opp. BSNL, Jagatpur Road, Jagatpur",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        postalCode: "382470",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "16192 Coastal Hwy",
        addressLocality: "Lewes",
        addressRegion: "Delaware",
        postalCode: "19958",
        addressCountry: "US",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <PartnerStrip />
      <WhyUs />
      <SolutionGrid />
      <MigrationDiagram />
      <ProcessTimeline />
      <CompareSection />
      <SuccessStories />
      <Stats />
      <IndustryChips />
      <InsightsTeaser />
      <CTABand />
    </>
  );
}
