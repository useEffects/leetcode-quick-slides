import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlideDeck } from "@/components/slides/slide-deck";
import { getContentIndex } from "@/lib/content/loader";

export const instant = false;

export function generateStaticParams() {
  return getContentIndex().problems.map((problem) => ({ slug: problem.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const problem = getContentIndex().problemBySlug.get(slug);
  if (!problem) return {};
  return {
    title: `#${problem.number} ${problem.title}`,
    description: problem.question,
    alternates: { canonical: `/problems/${problem.slug}` },
  };
}

export default async function ProblemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = getContentIndex();
  const problem = index.problemBySlug.get(slug);
  if (!problem) notFound();

  const pattern = index.patternBySlug.get(problem.patternSlug);
  if (!pattern) throw new Error(`Validated pattern ${problem.patternSlug} is unavailable`);

  const problems = pattern.problemSlugs.map((problemSlug) => {
    const related = index.problemBySlug.get(problemSlug);
    if (!related) throw new Error(`Validated problem ${problemSlug} is unavailable`);
    return related;
  });

  return <SlideDeck content={problem} pattern={pattern} problems={problems} />;
}
