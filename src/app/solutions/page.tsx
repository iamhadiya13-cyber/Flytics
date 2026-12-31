import OfferingDirectory from "@/components/sections/OfferingDirectory";
import { solutionOfferings } from "@/content/solutions";

export const metadata = {
  title: "Solutions",
  description: "Spot supply chain risks before they disrupt your business, and move legacy ETL workflows to the cloud faster with AI-powered tools.",
};

export default function SolutionsPage() {
  return (
    <OfferingDirectory
      {...metadata}
      eyebrow="Our Solutions"
      heading="Solving Business Challenges"
      offerings={solutionOfferings}
    />
  );
}
