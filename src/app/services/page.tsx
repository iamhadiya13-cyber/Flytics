import OfferingDirectory from "@/components/sections/OfferingDirectory";
import { serviceOfferings } from "@/content/solutions";

export const metadata = {
  title: "Services",
  description: "Assess supply chain disruptions and migrate legacy ETL workflows to cloud-based data platforms.",
};

export default function ServicesPage() {
  return <OfferingDirectory {...metadata} offerings={serviceOfferings} />;
}
