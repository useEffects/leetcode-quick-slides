import type { ContentIndex, SlideContent } from "./schema";

export type SlideNavigationLink = {
  href: string;
  title: string;
};

export type SlideNavigation = {
  position: number;
  total: number;
  previous?: SlideNavigationLink;
  next?: SlideNavigationLink;
};

export function getSlideHref(content: SlideContent) {
  return content.kind === "pattern"
    ? `/patterns/${content.slug}`
    : `/problems/${content.slug}`;
}

function toLink(content: SlideContent): SlideNavigationLink {
  return {
    href: getSlideHref(content),
    title: content.title,
  };
}

export function getSlideNavigation(
  index: ContentIndex,
  slug: string,
): SlideNavigation {
  const position = index.learningSequence.findIndex((entry) => entry.slug === slug);
  if (position === -1) {
    throw new Error(`Missing ${slug} from learning sequence`);
  }

  return {
    position: position + 1,
    total: index.learningSequence.length,
    previous:
      position > 0 ? toLink(index.learningSequence[position - 1]) : undefined,
    next:
      position < index.learningSequence.length - 1
        ? toLink(index.learningSequence[position + 1])
        : undefined,
  };
}
