import "server-only";

import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { validateContentSet } from "./validate";

function readJsonDirectory(directory: string) {
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".json") && !file.startsWith("_"))
    .sort()
    .map((file) => JSON.parse(fs.readFileSync(path.join(directory, file), "utf8")) as unknown);
}

export const getContentIndex = cache(() => {
  const root = path.join(process.cwd(), "content");
  return validateContentSet(
    readJsonDirectory(path.join(root, "patterns")),
    readJsonDirectory(path.join(root, "problems")),
  );
});
