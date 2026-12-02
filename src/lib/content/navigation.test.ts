import { describe, expect, it } from "vitest";
import countingPatternRaw from "../../../content/patterns/array-counting.json";
import cyclePatternRaw from "../../../content/patterns/cycle-detection.json";
import cyclicPatternRaw from "../../../content/patterns/cyclic-sort.json";
import disappearedRaw from "../../../content/problems/find-all-numbers-disappeared.json";
import duplicatesRaw from "../../../content/problems/find-all-duplicates.json";
import duplicateRaw from "../../../content/problems/find-duplicate-number.json";
import positiveRaw from "../../../content/problems/first-missing-positive.json";
import majorityRaw from "../../../content/problems/majority-element.json";
import majorityTwoRaw from "../../../content/problems/majority-element-ii.json";
import missingRaw from "../../../content/problems/missing-number.json";
import mismatchRaw from "../../../content/problems/set-mismatch.json";
import rotateRaw from "../../../content/problems/rotate-array.json";
import { getSlideNavigation } from "./navigation";
import { validateContentSet } from "./validate";

const index = validateContentSet(
  [countingPatternRaw, cyclicPatternRaw, cyclePatternRaw],
  [
    majorityRaw,
    majorityTwoRaw,
    rotateRaw,
    positiveRaw,
    duplicatesRaw,
    disappearedRaw,
    duplicateRaw,
    missingRaw,
    mismatchRaw,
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
    ).toBe("/patterns/cycle-detection");
  });

  it("omits previous and next at the sequence boundaries", () => {
    expect(getSlideNavigation(index, "array-counting").previous).toBeUndefined();
    expect(getSlideNavigation(index, "set-mismatch").next).toBeUndefined();
  });
});
