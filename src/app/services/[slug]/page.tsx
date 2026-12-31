import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfferingDetail from "@/components/sections/OfferingDetail";
import { getOfferingPath, serviceOfferings } from "@/content/solutions";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceOfferings.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const offering = serviceOfferings.find((item) => item.slug === slug);
  if (!offering) return { title: "Page Not Found" };

  return {
    title: `${offering.title} | ${offering.category}`,
    description: offering.description,
    alternates: { canonical: getOfferingPath(offering) },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const offering = serviceOfferings.find((item) => item.slug === slug);
  if (!offering) notFound();

  return <OfferingDetail solution={offering} />;
}
