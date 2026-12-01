export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://useeffects.github.io/leetcode-quick-slides";

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;
}
