import { describe, expect, it } from "vitest";
import patternRaw from "../../../content/patterns/cyclic-sort.json";
import countingPatternRaw from "../../../content/patterns/array-counting.json";
import cyclePatternRaw from "../../../content/patterns/cycle-detection.json";
import missingRaw from "../../../content/problems/missing-number.json";
import disappearedRaw from "../../../content/problems/find-all-numbers-disappeared.json";
import duplicateRaw from "../../../content/problems/find-duplicate-number.json";
import mismatchRaw from "../../../content/problems/set-mismatch.json";
import positiveRaw from "../../../content/problems/first-missing-positive.json";
import majorityRaw from "../../../content/problems/majority-element.json";
import majorityTwoRaw from "../../../content/problems/majority-element-ii.json";
import duplicatesRaw from "../../../content/problems/find-all-duplicates.json";
import rotateRaw from "../../../content/problems/rotate-array.json";
import { validateContentSet } from "./validate";

const patterns = [patternRaw, countingPatternRaw, cyclePatternRaw];
const problems = [
  missingRaw,
  disappearedRaw,
  duplicateRaw,
  mismatchRaw,
  positiveRaw,
  majorityRaw,
  majorityTwoRaw,
  rotateRaw,
  duplicatesRaw,
];

describe("validateContentSet", () => {
  it("indexes every checked-in pattern family", () => {
    const index = validateContentSet(patterns, problems);
    expect(index.patternBySlug.get("cyclic-sort")?.problemSlugs).toEqual([
      "first-missing-positive",
      "find-all-duplicates",
      "find-all-numbers-disappeared",
      "missing-number",
      "set-mismatch",
    ]);
    expect(index.patternBySlug.get("cycle-detection")?.problemSlugs).toEqual([
      "find-duplicate-number",
    ]);
    expect(index.patternBySlug.get("array-counting")?.problemSlugs).toEqual([
      "majority-element",
      "majority-element-ii",
    ]);
    expect(index.patterns.map((pattern) => pattern.slug)).toEqual([
      "array-counting",
      "cyclic-sort",
      "cycle-detection",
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
    ).toEqual([41, 442, 448, 268, 645]);
    expect(
      index.problems
        .filter((problem) => problem.patternSlug === "cycle-detection")
        .map((problem) => problem.number),
    ).toEqual([287]);
    expect(index.learningSequence.map((entry) => entry.slug)).toEqual([
      "array-counting",
      "majority-element",
      "majority-element-ii",
      "rotate-array",
      "cyclic-sort",
      "first-missing-positive",
      "find-all-duplicates",
      "find-all-numbers-disappeared",
      "cycle-detection",
      "find-duplicate-number",
      "missing-number",
      "set-mismatch",
    ]);
    expect(index.problemBySlug.get("first-missing-positive")?.difficulty).toBe("Hard");
    expect(index.problemBySlug.get("majority-element-ii")?.difficulty).toBe("Medium");
  });

  it("rejects duplicate problem numbers", () => {
    const duplicateNumber = {
      ...positiveRaw,
      slug: "another-positive",
      number: 268,
      sequenceOrder: 999,
      catalogRole: "extension" as const,
      source: null,
    };
    expect(() => validateContentSet(patterns, [...problems, duplicateNumber])).toThrow(
      "Duplicate problem number",
    );
  });

  it("rejects duplicate learning sequence positions", () => {
    const broken = { ...positiveRaw, sequenceOrder: majorityRaw.sequenceOrder };
    expect(() => validateContentSet(patterns, [...problems.filter(
      (problem) => problem.slug !== positiveRaw.slug,
    ), broken])).toThrow("Duplicate learning sequence order");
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

  it("preserves Boyer-Moore candidate timing in compressed arrows", () => {
    const majorityNodes = majorityRaw.gist.nodes;
    const firstCancellation = majorityNodes.find(
      (node) => node.id === "first-cancel",
    );
    const final = majorityNodes.find((node) => node.id === "two-wins");
    expect(firstCancellation?.note).toBe("candidate = 2 · count = 1");
    expect(firstCancellation?.transition).toContain(
      "candidate stays 2 because count has not reached zero",
    );
    expect(final?.transition).toContain(
      "count 1→0 (candidate stays 2)",
    );
    expect(final?.transition).toContain(
      "next 1 adopts candidate 1",
    );
    expect(final?.transition).toContain(
      "2: count 1→0 (candidate stays 1)",
    );
    expect(final?.transition).toContain(
      "final 2 adopts candidate 2",
    );

    const majorityTwoNodes = majorityTwoRaw.gist.nodes;
    const cancellation = majorityTwoNodes.find(
      (node) => node.id === "both-counts-zero",
    );
    const refill = majorityTwoNodes.find(
      (node) => node.id === "verify-survivors",
    );
    expect(cancellation?.transition).toContain("candidates remain 1 and 2");
    expect(refill?.transition).toContain("zero-count slots refill");
    expect(refill?.transition).toContain("verify survivors by real frequency");
  });
});
