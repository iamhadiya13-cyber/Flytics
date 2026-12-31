import OfferingDirectory from "@/components/sections/OfferingDirectory";
import { serviceOfferings } from "@/content/solutions";

export const metadata = {
  title: "Services",
  description: "End-to-end data services that turn scattered information into reliable insights, streamlined processes and sustainable growth. One team guides you from the first review to ongoing support.",
};

export default function ServicesPage() {
  return (
    <OfferingDirectory
      {...metadata}
      eyebrow="Our Services"
      heading="From Scattered Data to Smarter Decisions"
      offerings={serviceOfferings}
    />
  );
}
