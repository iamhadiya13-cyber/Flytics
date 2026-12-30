import Hero from "@/components/sections/Hero";
import PartnerStrip from "@/components/sections/PartnerStrip";
import SolutionGrid from "@/components/sections/SolutionGrid";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import ServiceHighlights from "@/components/sections/ServiceHighlights";
import SuccessStories from "@/components/sections/SuccessStories";
import IndustryChips from "@/components/sections/IndustryChips";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Flytics",
    legalName: "Figurative Analytics Pvt. Ltd.",
    url: "https://flyticsglob.com",
    logo: "https://flytics.com/brand/logo_03.png",
    description:
      "Flytics helps businesses make better decisions through data engineering, analytics, and AI, with partnerships across Oracle, Databricks, and Anthropic’s Claude Partner Network.",
    foundingDate: "2020",
    slogan: "Ease of Business Decision",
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
      <div className="min-h-dvh bg-white">
        <Hero />
      </div>
      <ProcessTimeline
        eyebrow="Our Approach"
        title="From Business Problem to Working Solution"
        description="A clear four-step process that turns your data into faster, more confident decisions."
        compact
      />
      <SolutionGrid />
      <ServiceHighlights />
      <IndustryChips />
      <PartnerStrip />
      <SuccessStories />
    </>
  );
}
