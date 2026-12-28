import { render } from "@testing-library/react";
import { Aura } from "./Aura";

describe("Aura", () => {
  it("membungkus child dengan varian, warna, dan durasi", () => {
    const { container, getByText } = render(<Aura variant="pulse" tone="danger" duration={2}>Isi</Aura>);
    const el = container.firstElementChild as HTMLElement;
    expect(getByText("Isi")).toBeInTheDocument();
    expect(el.className).toMatch(/pulse/);
    expect(el.className).toMatch(/danger/);
    expect(el.style.getPropertyValue("--aura-duration")).toBe("2s");
  });
});
