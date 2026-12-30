import OfferingDirectory from "@/components/sections/OfferingDirectory";
import { solutionOfferings } from "@/content/solutions";

export const metadata = {
  title: "Solutions",
  description: "We help businesses bring data together, automate how it moves between systems, and turn it into insights through interactive dashboards and AI.",
};

export default function SolutionsPage() {
  return <OfferingDirectory {...metadata} offerings={solutionOfferings} />;
}
