import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlideDeck } from "@/components/slides/slide-deck";
import { getContentIndex } from "@/lib/content/loader";

export const instant = false;

export function generateStaticParams() {
  return getContentIndex().patterns.map((pattern) => ({ slug: pattern.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pattern = getContentIndex().patternBySlug.get(slug);
  if (!pattern) return {};
  return {
    title: pattern.title,
    description: pattern.summary,
    alternates: { canonical: `/patterns/${pattern.slug}` },
  };
}

export default async function PatternPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = getContentIndex();
  const pattern = index.patternBySlug.get(slug);
  if (!pattern) notFound();

  const problems = pattern.problemSlugs.map((problemSlug) => {
    const problem = index.problemBySlug.get(problemSlug);
    if (!problem) throw new Error(`Validated problem ${problemSlug} is unavailable`);
    return problem;
  });

  return <SlideDeck content={pattern} pattern={pattern} problems={problems} />;
}
