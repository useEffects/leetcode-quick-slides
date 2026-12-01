import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import patternRaw from "../../../content/patterns/cyclic-sort.json";
import missingRaw from "../../../content/problems/missing-number.json";
import disappearedRaw from "../../../content/problems/find-all-numbers-disappeared.json";
import duplicateRaw from "../../../content/problems/find-duplicate-number.json";
import mismatchRaw from "../../../content/problems/set-mismatch.json";
import positiveRaw from "../../../content/problems/first-missing-positive.json";
import { validateContentSet } from "@/lib/content/validate";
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
  [patternRaw],
  [missingRaw, disappearedRaw, duplicateRaw, mismatchRaw, positiveRaw],
);
const pattern = index.patterns[0];
const problem = index.problemBySlug.get("find-duplicate-number")!;

describe("SlideDeck", () => {
  it("renders walkthrough, approaches, and thought-process slides", async () => {
    const user = userEvent.setup();
    render(<SlideDeck content={problem} pattern={pattern} problems={index.problems} />);
    expect(screen.getByRole("heading", { name: "Find the Duplicate Number" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next step" })).toBeInTheDocument();
    expect(screen.getByText("1 already home")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Approaches" }));
    expect(screen.getByText("Brute force")).toBeInTheDocument();
    expect(screen.getAllByText(/Floyd's cycle detection/).length).toBeGreaterThan(0);

    await user.click(screen.getByRole("button", { name: "Thought process" }));
    expect(screen.getByText(/mutates the array/i)).toBeInTheDocument();
    expect(screen.getByTestId("formula")).toHaveTextContent("duplicate");
  });
});
