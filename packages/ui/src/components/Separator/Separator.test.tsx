import { render, screen } from "@testing-library/react";
import { Separator } from "./Separator";

describe("Separator", () => {
  it("role separator dengan orientasi horizontal bawaan", () => {
    render(<Separator />);
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "horizontal");
  });

  it("orientasi vertikal", () => {
    render(<Separator orientation="vertical" />);
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical");
  });

  it("label tampil pada horizontal tetapi tidak pada vertikal", () => {
    const { rerender } = render(<Separator label="ATAU" />);
    expect(screen.getByText("ATAU")).toBeInTheDocument();
    rerender(<Separator orientation="vertical" label="ATAU" />);
    expect(screen.queryByText("ATAU")).not.toBeInTheDocument();
  });
});
