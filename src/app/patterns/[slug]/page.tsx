import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SlideDeck } from "@/components/slides/slide-deck";
import { getContentIndex } from "@/lib/content/loader";
import { getSlideNavigation } from "@/lib/content/navigation";
import { highlightCode } from "@/lib/highlight";
import { absoluteUrl } from "@/lib/site";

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
    alternates: { canonical: absoluteUrl(`/patterns/${pattern.slug}/`) },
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

  const highlightedCode = await highlightCode(pattern.template.code);
  return (
    <SlideDeck
      content={pattern}
      highlightedCode={highlightedCode}
      navigation={getSlideNavigation(index, pattern.slug)}
    />
  );
}
