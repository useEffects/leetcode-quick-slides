import { describe, expect, it } from "vitest";
import patternRaw from "../../../content/patterns/cyclic-sort.json";
import countingPatternRaw from "../../../content/patterns/array-counting.json";
import missingRaw from "../../../content/problems/missing-number.json";
import disappearedRaw from "../../../content/problems/find-all-numbers-disappeared.json";
import duplicateRaw from "../../../content/problems/find-duplicate-number.json";
import mismatchRaw from "../../../content/problems/set-mismatch.json";
import positiveRaw from "../../../content/problems/first-missing-positive.json";
import majorityRaw from "../../../content/problems/majority-element.json";
import majorityTwoRaw from "../../../content/problems/majority-element-ii.json";
import { validateContentSet } from "./validate";

const patterns = [patternRaw, countingPatternRaw];
const problems = [
  missingRaw,
  disappearedRaw,
  duplicateRaw,
  mismatchRaw,
  positiveRaw,
  majorityRaw,
  majorityTwoRaw,
];

describe("validateContentSet", () => {
  it("indexes every checked-in pattern family", () => {
    const index = validateContentSet(patterns, problems);
    expect(index.patternBySlug.get("cyclic-sort")?.problemSlugs).toHaveLength(5);
    expect(index.patternBySlug.get("array-counting")?.problemSlugs).toEqual([
      "majority-element",
      "majority-element-ii",
    ]);
    expect(index.patterns.map((pattern) => pattern.slug)).toEqual([
      "array-counting",
      "cyclic-sort",
    ]);
    expect(
      index.problems
        .filter((problem) => problem.patternSlug === "array-counting")
        .map((problem) => problem.number),
    ).toEqual([169, 229]);
    expect(
      index.problems
        .filter((problem) => problem.patternSlug === "cyclic-sort")
        .map((problem) => problem.number),
    ).toEqual([41, 448, 287, 268, 645]);
    expect(index.problemBySlug.get("first-missing-positive")?.difficulty).toBe("Hard");
    expect(index.problemBySlug.get("majority-element-ii")?.difficulty).toBe("Medium");
  });

  it("rejects duplicate problem numbers", () => {
    const duplicateNumber = { ...positiveRaw, slug: "another-positive", number: 268 };
    expect(() => validateContentSet(patterns, [...problems, duplicateNumber])).toThrow(
      "Duplicate problem number",
    );
  });

  it("rejects broken pointer references", () => {
    const broken = structuredClone(missingRaw);
    broken.gist.nodes[0].pointers.i = 99;
    expect(() =>
      validateContentSet(patterns, [broken, ...problems.slice(1)]),
    ).toThrow("references index 99");
  });

  it("rejects missing pattern references", () => {
    const broken = { ...missingRaw, patternSlug: "not-real" };
    expect(() => validateContentSet([patternRaw], [broken])).toThrow(
      "references missing pattern",
    );
  });

  it("preserves Boyer-Moore candidate timing in timeline gists", () => {
    const majorityNodes = majorityRaw.gist.nodes;
    const secondOne = majorityNodes.find((node) => node.id === "second-one");
    const thirdOne = majorityNodes.find((node) => node.id === "third-one");
    expect(secondOne?.variables.after).toBe("candidate=2 · count=0");
    expect(thirdOne?.variables.before).toBe("candidate=2 · count=0");
    expect(thirdOne?.variables.after).toBe("candidate=1 · count=1");

    const majorityTwoNodes = majorityTwoRaw.gist.nodes;
    const cancellation = majorityTwoNodes.find((node) => node.id === "three-cancels");
    const refill = majorityTwoNodes.find((node) => node.id === "second-one");
    expect(cancellation?.variables.after).toBe("c1=1/0 · c2=2/0");
    expect(refill?.variables.before).toBe("c1=1/0 · c2=2/0");
  });
});
