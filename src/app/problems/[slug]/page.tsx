import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlideDeck } from "@/components/slides/slide-deck";
import { getContentIndex } from "@/lib/content/loader";
import { getSlideNavigation } from "@/lib/content/navigation";
import { highlightCode } from "@/lib/highlight";
import { absoluteUrl } from "@/lib/site";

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
    alternates: { canonical: absoluteUrl(`/problems/${problem.slug}/`) },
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

  const highlightedCode = await highlightCode(problem.template.code);
  return (
    <SlideDeck
      content={problem}
      highlightedCode={highlightedCode}
      navigation={getSlideNavigation(index, problem.slug)}
    />
  );
}
