import { describe, expect, it } from "vitest";
import patternRaw from "../../../content/patterns/cyclic-sort.json";
import missingRaw from "../../../content/problems/missing-number.json";
import disappearedRaw from "../../../content/problems/find-all-numbers-disappeared.json";
import duplicateRaw from "../../../content/problems/find-duplicate-number.json";
import mismatchRaw from "../../../content/problems/set-mismatch.json";
import positiveRaw from "../../../content/problems/first-missing-positive.json";
import { validateContentSet } from "./validate";

const problems = [missingRaw, disappearedRaw, duplicateRaw, mismatchRaw, positiveRaw];

describe("validateContentSet", () => {
  it("indexes the checked-in Cycle Sort family", () => {
    const index = validateContentSet([patternRaw], problems);
    expect(index.patternBySlug.get("cyclic-sort")?.problemSlugs).toHaveLength(5);
    expect(index.problemBySlug.get("first-missing-positive")?.difficulty).toBe("Hard");
  });

  it("rejects duplicate problem numbers", () => {
    const duplicateNumber = { ...positiveRaw, slug: "another-positive", number: 268 };
    expect(() => validateContentSet([patternRaw], [...problems, duplicateNumber])).toThrow(
      "Duplicate problem number",
    );
  });

  it("rejects broken pointer references", () => {
    const broken = structuredClone(missingRaw);
    broken.walkthrough.steps[0].pointers.i = 99;
    expect(() =>
      validateContentSet([patternRaw], [broken, ...problems.slice(1)]),
    ).toThrow("references index 99");
  });

  it("rejects missing pattern references", () => {
    const broken = { ...missingRaw, patternSlug: "not-real" };
    expect(() => validateContentSet([patternRaw], [broken])).toThrow(
      "references missing pattern",
    );
  });
});
