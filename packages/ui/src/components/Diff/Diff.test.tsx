import { fireEvent, render, screen } from "@testing-library/react";
import { Diff } from "./Diff";

describe("Diff", () => {
  it("memotong sisi sebelum sesuai posisi slider", () => {
    const onPositionChange = vi.fn();
    render(<Diff before={<p>Lama</p>} after={<p>Baru</p>} onPositionChange={onPositionChange} />);
    const slider = screen.getByRole("slider", { name: "Geser untuk membandingkan" });
    const before = screen.getByText("Lama").parentElement!;
    expect(before.style.clipPath).toContain("50%");
    fireEvent.change(slider, { target: { value: "80" } });
    expect(onPositionChange).toHaveBeenCalledWith(80);
    expect(before.style.clipPath).toContain("20%");
  });

  it("menjepit posisi terkontrol ke 0–100", () => {
    render(<Diff before="a" after="b" position={140} label="Banding" />);
    expect(screen.getByRole("slider", { name: "Banding" })).toHaveValue("100");
  });
});
