import { getCaseStudy, getAllSlugs } from "@/lib/case-studies";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CaseStudyClient from "./CaseStudyClient";
import HydrogenServiceDesignClient from "./HydrogenServiceDesignClient";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Not Found" };

  return {
    title: `${cs.company} | ${cs.role} · Joseph Chimezie`,
    description: cs.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  if (slug === "hydrogen") {
    return <HydrogenServiceDesignClient cs={cs} />;
  }

  return <CaseStudyClient cs={cs} />;
}
