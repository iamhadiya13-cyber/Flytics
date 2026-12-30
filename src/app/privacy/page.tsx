import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Accordion from "@/components/ui/Accordion";
import { businessEmail } from "@/content/contact";

export const metadata: Metadata = {
  title: "Privacy Policy | Flytics",
  description: "Flytics Privacy Policy regarding enterprise customer data, assessments, and analytics.",
};

const sections = [
  {
    id: "collect",
    title: "Information We Collect",
    content: (
      <p>
        When you request an architecture assessment, subscribe to insights, or contact us through flytics.com, we collect business contact information including your full name, enterprise work email, company name, industry, and project specifications.
      </p>
    ),
  },
  {
    id: "use",
    title: "How We Use Your Information",
    content: (
      <>
        <p>Flytics uses your information exclusively to:</p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Deliver scheduled architecture assessments and technical briefings.</li>
          <li>Evaluate prospective modernization requirements against our partner blueprints.</li>
          <li>Send requested technical insights, whitepapers, and engineering updates.</li>
        </ul>
      </>
    ),
  },
  {
    id: "protection",
    title: "Client Data Protection & Non-Disclosure",
    content: (
      <p>
        Flytics treats all technical architectures, data schemas, and workload volumes shared during technical assessments as strictly confidential under mutual NDA standards. We never sell, rent, or distribute client contact or infrastructure details to third parties.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <p>
        For privacy inquiries or data removal requests, email us at{" "}
        <a href={`mailto:${businessEmail}`} className="font-bold text-[#2F6199] hover:underline">
          {businessEmail}
        </a>
        .
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        description="Last revised: January 2025"
        crumbs={[{ label: "Privacy Policy" }]}
      />
      <div className="bg-white pb-24 pt-16">
        <div className="mx-auto max-w-[860px] px-4 md:px-8">
          <Accordion defaultOpenId="collect" items={sections} />
        </div>
      </div>
    </>
  );
}
