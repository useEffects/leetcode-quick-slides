import { describe, expect, it } from "vitest";
import patternRaw from "../../../content/patterns/cyclic-sort.json";
import countingPatternRaw from "../../../content/patterns/array-counting.json";
import intervalPatternRaw from "../../../content/patterns/interval-merge.json";
import prefixPatternRaw from "../../../content/patterns/prefix-sum.json";
import disappearedRaw from "../../../content/problems/find-all-numbers-disappeared.json";
import duplicateRaw from "../../../content/problems/find-duplicate-number.json";
import positiveRaw from "../../../content/problems/first-missing-positive.json";
import majorityRaw from "../../../content/problems/majority-element.json";
import majorityTwoRaw from "../../../content/problems/majority-element-ii.json";
import duplicatesRaw from "../../../content/problems/find-all-duplicates.json";
import rotateRaw from "../../../content/problems/rotate-array.json";
import mountainRaw from "../../../content/problems/longest-mountain-in-array.json";
import distanceRaw from "../../../content/problems/maximize-distance-to-closest-person.json";
import winnerRaw from "../../../content/problems/find-the-winner-of-an-array-game.json";
import browserRaw from "../../../content/problems/design-browser-history.json";
import mergeRaw from "../../../content/problems/merge-intervals.json";
import arrowsRaw from "../../../content/problems/minimum-number-of-arrows-to-burst-balloons.json";
import twoWindowsRaw from "../../../content/problems/maximum-sum-of-two-non-overlapping-subarrays.json";
import { validateContentSet } from "./validate";

const patterns = [patternRaw, countingPatternRaw, intervalPatternRaw, prefixPatternRaw];
const problems = [
  disappearedRaw,
  duplicateRaw,
  positiveRaw,
  majorityRaw,
  majorityTwoRaw,
  rotateRaw,
  duplicatesRaw,
  mountainRaw,
  distanceRaw,
  winnerRaw,
  browserRaw,
  mergeRaw,
  arrowsRaw,
  twoWindowsRaw,
];

describe("validateContentSet", () => {
  it("indexes every checked-in pattern family", () => {
    const index = validateContentSet(patterns, problems);
    expect(index.patternBySlug.get("cyclic-sort")?.problemSlugs).toEqual([
      "first-missing-positive",
      "find-all-duplicates",
      "find-all-numbers-disappeared",
      "find-duplicate-number",
    ]);
    expect(index.patternBySlug.get("array-counting")?.problemSlugs).toEqual([
      "majority-element",
      "majority-element-ii",
    ]);
    expect(index.patternBySlug.get("interval-merge")?.problemSlugs).toEqual([
      "merge-intervals",
      "minimum-number-of-arrows-to-burst-balloons",
    ]);
    expect(index.patternBySlug.get("prefix-sum")?.problemSlugs).toEqual([
      "maximum-sum-of-two-non-overlapping-subarrays",
    ]);
    expect(index.patterns.map((pattern) => pattern.slug)).toEqual([
      "array-counting",
      "cyclic-sort",
      "interval-merge",
      "prefix-sum",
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
    ).toEqual([41, 442, 448, 287]);
    expect(index.learningSequence.map((entry) => entry.slug)).toEqual([
      "array-counting",
      "majority-element",
      "majority-element-ii",
      "rotate-array",
      "cyclic-sort",
      "first-missing-positive",
      "find-all-duplicates",
      "find-all-numbers-disappeared",
      "find-duplicate-number",
      "longest-mountain-in-array",
      "maximize-distance-to-closest-person",
      "find-the-winner-of-an-array-game",
      "design-browser-history",
      "interval-merge",
      "merge-intervals",
      "minimum-number-of-arrows-to-burst-balloons",
      "prefix-sum",
      "maximum-sum-of-two-non-overlapping-subarrays",
    ]);
    expect(index.problemBySlug.get("first-missing-positive")?.difficulty).toBe("Hard");
    expect(index.problemBySlug.get("majority-element-ii")?.difficulty).toBe("Medium");
    expect(index.problemBySlug.get("longest-mountain-in-array")?.source?.order).toBe(207);
    expect(index.problemBySlug.get("maximize-distance-to-closest-person")?.source?.order).toBe(209);
    expect(index.problemBySlug.get("find-the-winner-of-an-array-game")?.source?.order).toBe(212);
    expect(index.problemBySlug.get("design-browser-history")?.source?.order).toBe(214);
    expect(index.problemBySlug.get("merge-intervals")?.source?.order).toBe(216);
    expect(index.problemBySlug.get("minimum-number-of-arrows-to-burst-balloons")?.source?.order).toBe(222);
    expect(index.problemBySlug.get("maximum-sum-of-two-non-overlapping-subarrays")?.source?.order).toBe(235);
  });

  it("rejects duplicate problem numbers", () => {
    const duplicateNumber = {
      ...positiveRaw,
      slug: "another-positive",
      number: 287,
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
    const broken = structuredClone(disappearedRaw);
    broken.gist.nodes[0].pointers.i = 99;
    expect(() =>
      validateContentSet(patterns, [
        broken,
        ...problems.filter((problem) => problem.slug !== disappearedRaw.slug),
      ]),
    ).toThrow("references index 99");
  });

  it("rejects missing pattern references", () => {
    const broken = { ...disappearedRaw, patternSlug: "not-real" };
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

  it("preserves the requested mountain state transitions", () => {
    const code = mountainRaw.template.code;
    expect(code).toContain("curr = arr[i]");
    expect(code).toContain("if state == 2:\n                    running = 2");
    expect(code).toContain("elif state == 2:");
    expect(code).toContain("state = 0\n                running = 1");
    expect(mountainRaw.gist.nodes[1].transition).toContain(
      "state 1 becomes state 2",
    );
    expect(mountainRaw.gist.nodes[2].transition).toContain(
      "fresh ascent starts at running = 2",
    );
  });

  it("preserves the authoritative closest-seat control flow", () => {
    const code = distanceRaw.template.code;
    expect(code.indexOf("if i == -1:")).toBeLessThan(code.indexOf("else:"));
    expect(code).toContain("distance = j");
    expect(code).toContain("distance = j - i");
    expect(code).toContain("ans = max(ans, distance // 2)");
    expect(code).toContain("return max(ans, n - i - 1)");
  });

  it("preserves the authoritative array-game style", () => {
    const code = winnerRaw.template.code;
    expect(code).toContain("q = deque(arr)");
    expect(code).toContain("k = min(k, n)");
    expect(code).toContain("chall = arr[i]");
    expect(code).toContain("count = 1\n                champ = chall");
    expect(code).toContain("return champ");
    expect(winnerRaw.gist.nodes[1].transition).toContain(
      "count resets to 1, not 0",
    );
  });

  it("preserves browser-history deque direction", () => {
    const code = browserRaw.template.code;
    expect(code).toContain("self.qforward.appendleft(curr)");
    expect(code).toContain("self.homepage = self.qforward.popleft()");
    expect(code).toContain("range(min(steps, len(self.qback)))");
    expect(code).toContain("range(min(steps, len(self.qforward)))");
    expect(browserRaw.gist.nodes[1].transition).toContain(
      "appendleft keeps FB before YT",
    );
  });

  it("appends merged intervals only when complete", () => {
    const code = mergeRaw.template.code;
    expect(code).toContain("if not intervals:\n            return []");
    expect(code).toContain("A = [a_start, max(a_end, b_end)]");
    expect(code).toContain("ans.append(A)\n                A = B");
    expect(code).toContain("ans.append(A)\n\n        return ans");
    expect(mergeRaw.gist.nodes[0].note).toContain("ans stays empty");
    expect(mergeRaw.gist.nodes[1].transition).toContain(
      "intermediate A was never appended",
    );
    expect(mergeRaw.gist.nodes[2].transition).toContain("append final A");
  });

  it("shrinks the shared arrow intersection", () => {
    const code = arrowsRaw.template.code;
    expect(code).toContain("points.sort()");
    expect(code).toContain("for B in points[1:]:");
    expect(code).toContain(
      "A = [max(a_start, b_start), min(a_end, b_end)]",
    );
    expect(code).toContain("ans += 1\n                A = B");
    expect(arrowsRaw.gist.nodes[0].note).toContain("A = [2,6]");
    expect(arrowsRaw.gist.nodes[1].transition).toContain(
      "a_end < b_start",
    );
  });

  it("replaces quadratic pair scans with a prefix best", () => {
    const code = twoWindowsRaw.template.code;
    expect(code).toContain("def get_prefix(k):");
    expect(code).toContain("incoming = nums[i]");
    expect(code).toContain("outgoing = nums[i - k]");
    expect(code).toContain("for right_start in range(left_size, len(right_windows))");
    expect(code).toContain("left_start = right_start - left_size");
    expect(code).toContain("best_left = max(best_left, left_windows[left_start])");
    expect(code).toContain("get_best(first, firstLen, second)");
    expect(code).toContain("get_best(second, secondLen, first)");
    expect(twoWindowsRaw.gist.nodes[1].transition).toContain(
      "becomes eligible",
    );
    expect(twoWindowsRaw.gist.nodes[2].note).toContain("Answer = 20");
  });
});
