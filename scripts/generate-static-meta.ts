import fs from "node:fs";
import path from "node:path";
import { validateContentSet } from "../src/lib/content/validate";

function readJsonDirectory(directory: string) {
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".json") && !file.startsWith("_"))
    .sort()
    .map((file) => JSON.parse(fs.readFileSync(path.join(directory, file), "utf8")) as unknown);
}

const root = process.cwd();
const contentRoot = path.join(root, "content");
const publicRoot = path.join(root, "public");
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://useeffects.github.io/leetcode-quick-slides";
const index = validateContentSet(
  readJsonDirectory(path.join(contentRoot, "patterns")),
  readJsonDirectory(path.join(contentRoot, "problems")),
);

const urls = [
  `${siteUrl}/`,
  `${siteUrl}/catalog/`,
  ...index.patterns.map((pattern) => `${siteUrl}/patterns/${pattern.slug}/`),
  ...index.problems.map((problem) => `${siteUrl}/problems/${problem.slug}/`),
];

fs.mkdirSync(publicRoot, { recursive: true });
fs.writeFileSync(
  path.join(publicRoot, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
fs.writeFileSync(
  path.join(publicRoot, "sitemap.xml"),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${url}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n"),
);
