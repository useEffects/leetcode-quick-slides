import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import patternRaw from "../../../content/patterns/cyclic-sort.json";
import cyclePatternRaw from "../../../content/patterns/cycle-detection.json";
import missingRaw from "../../../content/problems/missing-number.json";
import disappearedRaw from "../../../content/problems/find-all-numbers-disappeared.json";
import duplicatesRaw from "../../../content/problems/find-all-duplicates.json";
import duplicateRaw from "../../../content/problems/find-duplicate-number.json";
import mismatchRaw from "../../../content/problems/set-mismatch.json";
import positiveRaw from "../../../content/problems/first-missing-positive.json";
import { validateContentSet } from "@/lib/content/validate";
import { getSlideNavigation } from "@/lib/content/navigation";
import type { HighlightedLine } from "@/lib/highlight";
import { SlideDeck } from "./slide-deck";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("@xyflow/react", () => ({
  Background: () => null,
  BackgroundVariant: { Dots: "dots" },
  Handle: () => null,
  Position: { Left: "left", Right: "right" },
  ReactFlow: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

const index = validateContentSet(
  [patternRaw, cyclePatternRaw],
  [
    missingRaw,
    disappearedRaw,
    duplicatesRaw,
    duplicateRaw,
    mismatchRaw,
    positiveRaw,
  ],
);
const problem = index.problemBySlug.get("find-duplicate-number")!;
const highlightedCode: HighlightedLine[] = problem.template.code.split("\n").map((line) => [
  {
    content: line,
    light: { color: "#4c4f69" },
    dark: { color: "#cdd6f4" },
  },
]);

describe("SlideDeck", () => {
  it("renders every quick-revision section together", () => {
    render(
      <SlideDeck
        content={problem}
        highlightedCode={highlightedCode}
        navigation={getSlideNavigation(index, problem.slug)}
      />,
    );
    expect(
      screen.getByRole("heading", { name: /Find the Duplicate Number/ }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Next step" })).not.toBeInTheDocument();
    expect(screen.getByText("Enter at value 1")).toBeInTheDocument();
    expect(screen.getAllByText("Answer = 2").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Open in LeetCode/ })).toHaveAttribute(
      "href",
      problem.leetcodeUrl,
    );
    expect(screen.getByText("Brute force")).toBeInTheDocument();
    expect(screen.getAllByText(/cycle entry/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/input is read-only/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Previous: Cycle Detection/ })).toHaveAttribute(
      "rel",
      "prev",
    );
    expect(screen.getByText(/Space O\(1\)/)).toBeInTheDocument();
    const token = document.querySelector<HTMLElement>(".shiki-token");
    expect(token?.style.getPropertyValue("--shiki-light")).toBe("#4c4f69");
    expect(token?.style.getPropertyValue("--shiki-dark")).toBe("#cdd6f4");
    expect(token?.style.fontFamily).toBe("inherit");
    expect(token?.style.fontStyle).toBe("normal");
    const codeSurface = document.querySelector<HTMLElement>(".code-surface");
    expect(codeSurface?.style.fontFamily).toContain("Cascadia Code Variable");
    expect(codeSurface?.querySelector("code")?.style.fontFamily).toBe("inherit");
  });
});
