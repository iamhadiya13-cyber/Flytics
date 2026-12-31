import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfferingDetail from "@/components/sections/OfferingDetail";
import { getOfferingPath, solutionOfferings } from "@/content/solutions";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutionOfferings.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const offering = solutionOfferings.find((item) => item.slug === slug);
  if (!offering) return { title: "Page Not Found" };

  return {
    title: `${offering.title} | ${offering.category}`,
    description: offering.description,
    alternates: { canonical: getOfferingPath(offering) },
  };
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const offering = solutionOfferings.find((item) => item.slug === slug);
  if (!offering) notFound();

  return <OfferingDetail solution={offering} />;
}
