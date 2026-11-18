import { render, screen } from "@testing-library/react";
import { Kbd } from "./Kbd";

describe("Kbd", () => {
  it("dirender sebagai elemen kbd", () => {
    render(<Kbd>Ctrl</Kbd>);
    expect(screen.getByText("Ctrl").tagName).toBe("KBD");
  });

  it("meneruskan ref dan className", () => {
    const ref = { current: null as HTMLElement | null };
    render(<Kbd ref={ref} className="x">K</Kbd>);
    expect(ref.current).toHaveClass("x");
  });
});
