import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HelperText } from "./rough-diagram";

describe("HelperText", () => {
  it("highlights array values without leaking a closing bracket", () => {
    render(<HelperText text="frequency = 4 · [[Answer = [1]]]" />);

    expect(screen.getByText("Answer = [1]")).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent("Answer = [1] ]");
  });
});
