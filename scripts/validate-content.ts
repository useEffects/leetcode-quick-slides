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

const root = path.join(process.cwd(), "content");
const index = validateContentSet(
  readJsonDirectory(path.join(root, "patterns")),
  readJsonDirectory(path.join(root, "problems")),
);

console.log(`Validated ${index.patterns.length} pattern and ${index.problems.length} problem slides.`);
