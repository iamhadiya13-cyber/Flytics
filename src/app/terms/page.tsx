import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Accordion from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "Terms of Service | Flytics",
  description: "Terms and conditions governing the use of the Flytics website and assessment services.",
};

const sections = [
  {
    id: "agreement",
    title: "Agreement to Terms",
    content: (
      <p>
        By accessing or using the Flytics website (flytics.com), you agree to be bound by these Terms of Service and all applicable laws and regulations governing enterprise technology consulting.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Intellectual Property Rights",
    content: (
      <p>
        All content, brand design tokens, architecture blueprints, diagrams, and methodologies presented on this site are the intellectual property of Flytics Technologies Pvt. Ltd. and are protected by applicable copyright and trademark laws.
      </p>
    ),
  },
  {
    id: "trademarks",
    title: "Partner Trademarks",
    content: (
      <p>
        Oracle, Oracle Cloud Infrastructure, OCI, and Autonomous Database are registered trademarks of Oracle Corporation. Databricks, Delta Lake, Unity Catalog, and MLflow are registered trademarks of Databricks, Inc. Use of these names and badges indicates partner status and does not imply direct product endorsement.
      </p>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    content: (
      <p>
        Assessment findings and estimates provided on the site represent indicative guidelines based on historical benchmarks. Formal SLAs and technical warranties are established via specific Statements of Work (SOWs).
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Terms"
        title="Terms of Service"
        description="Last revised: January 2025"
        crumbs={[{ label: "Terms of Service" }]}
      />
      <div className="bg-white pb-24 pt-16">
        <div className="mx-auto max-w-[860px] px-4 md:px-8">
          <Accordion defaultOpenId="agreement" items={sections} />
        </div>
      </div>
    </>
  );
}
