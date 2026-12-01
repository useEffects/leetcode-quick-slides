import { describe, expect, it } from "vitest";
import { stepReducer } from "./walkthrough";

describe("stepReducer", () => {
  it("moves through steps and clamps both ends", () => {
    expect(stepReducer(0, { type: "previous" }, 4)).toBe(0);
    expect(stepReducer(0, { type: "next" }, 4)).toBe(1);
    expect(stepReducer(3, { type: "next" }, 4)).toBe(3);
    expect(stepReducer(1, { type: "last" }, 4)).toBe(3);
    expect(stepReducer(3, { type: "first" }, 4)).toBe(0);
    expect(stepReducer(1, { type: "go", index: 20 }, 4)).toBe(3);
  });
});
