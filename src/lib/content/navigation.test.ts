import { describe, expect, it } from "vitest";
import countingPatternRaw from "../../../content/patterns/array-counting.json";
import cyclicPatternRaw from "../../../content/patterns/cyclic-sort.json";
import intervalPatternRaw from "../../../content/patterns/interval-merge.json";
import prefixPatternRaw from "../../../content/patterns/prefix-sum.json";
import disappearedRaw from "../../../content/problems/find-all-numbers-disappeared.json";
import duplicatesRaw from "../../../content/problems/find-all-duplicates.json";
import duplicateRaw from "../../../content/problems/find-duplicate-number.json";
import positiveRaw from "../../../content/problems/first-missing-positive.json";
import majorityRaw from "../../../content/problems/majority-element.json";
import majorityTwoRaw from "../../../content/problems/majority-element-ii.json";
import rotateRaw from "../../../content/problems/rotate-array.json";
import mountainRaw from "../../../content/problems/longest-mountain-in-array.json";
import distanceRaw from "../../../content/problems/maximize-distance-to-closest-person.json";
import winnerRaw from "../../../content/problems/find-the-winner-of-an-array-game.json";
import browserRaw from "../../../content/problems/design-browser-history.json";
import mergeRaw from "../../../content/problems/merge-intervals.json";
import arrowsRaw from "../../../content/problems/minimum-number-of-arrows-to-burst-balloons.json";
import twoWindowsRaw from "../../../content/problems/maximum-sum-of-two-non-overlapping-subarrays.json";
import { getSlideNavigation } from "./navigation";
import { validateContentSet } from "./validate";

const index = validateContentSet(
  [countingPatternRaw, cyclicPatternRaw, intervalPatternRaw, prefixPatternRaw],
  [
    majorityRaw,
    majorityTwoRaw,
    rotateRaw,
    positiveRaw,
    duplicatesRaw,
    disappearedRaw,
    duplicateRaw,
    mountainRaw,
    distanceRaw,
    winnerRaw,
    browserRaw,
    mergeRaw,
    arrowsRaw,
    twoWindowsRaw,
  ],
);

describe("getSlideNavigation", () => {
  it("crosses from Array Counting through Rotate Array into Cyclic Sort", () => {
    expect(getSlideNavigation(index, "majority-element-ii").next).toEqual({
      href: "/problems/rotate-array",
      title: "Rotate Array",
    });
    expect(getSlideNavigation(index, "rotate-array")).toMatchObject({
      previous: {
        href: "/problems/majority-element-ii",
        title: "Majority Element II",
      },
      next: {
        href: "/patterns/cyclic-sort",
        title: "Cyclic Sort",
      },
    });
    expect(getSlideNavigation(index, "cyclic-sort")).toMatchObject({
      previous: {
        href: "/problems/rotate-array",
        title: "Rotate Array",
      },
      next: {
        href: "/problems/first-missing-positive",
        title: "First Missing Positive",
      },
    });
  });

  it("keeps the canonical Cyclic Sort problem order", () => {
    expect(getSlideNavigation(index, "first-missing-positive").next?.href).toBe(
      "/problems/find-all-duplicates",
    );
    expect(getSlideNavigation(index, "find-all-duplicates").next?.href).toBe(
      "/problems/find-all-numbers-disappeared",
    );
    expect(
      getSlideNavigation(index, "find-all-numbers-disappeared").next?.href,
    ).toBe("/problems/find-duplicate-number");
    expect(getSlideNavigation(index, "find-duplicate-number").next?.href).toBe(
      "/problems/longest-mountain-in-array",
    );
    expect(getSlideNavigation(index, "longest-mountain-in-array").next?.href).toBe(
      "/problems/maximize-distance-to-closest-person",
    );
    expect(
      getSlideNavigation(index, "maximize-distance-to-closest-person").next?.href,
    ).toBe("/problems/find-the-winner-of-an-array-game");
    expect(
      getSlideNavigation(index, "find-the-winner-of-an-array-game").next?.href,
    ).toBe("/problems/design-browser-history");
    expect(getSlideNavigation(index, "design-browser-history").next?.href).toBe(
      "/patterns/interval-merge",
    );
    expect(getSlideNavigation(index, "interval-merge").next?.href).toBe(
      "/problems/merge-intervals",
    );
    expect(getSlideNavigation(index, "merge-intervals").next?.href).toBe(
      "/problems/minimum-number-of-arrows-to-burst-balloons",
    );
    expect(
      getSlideNavigation(index, "minimum-number-of-arrows-to-burst-balloons").next
        ?.href,
    ).toBe("/patterns/prefix-sum");
    expect(getSlideNavigation(index, "prefix-sum").next?.href).toBe(
      "/problems/maximum-sum-of-two-non-overlapping-subarrays",
    );
  });

  it("omits previous and next at the sequence boundaries", () => {
    expect(getSlideNavigation(index, "array-counting").previous).toBeUndefined();
    expect(
      getSlideNavigation(index, "maximum-sum-of-two-non-overlapping-subarrays").next,
    ).toBeUndefined();
  });
});
