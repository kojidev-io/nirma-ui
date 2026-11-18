import { render, screen } from "@testing-library/react";
import { Progress } from "./Progress";

describe("Progress", () => {
  it("menetapkan atribut aria dan lebar bar sesuai nilai", () => {
    render(<Progress value={40} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
    expect(bar.firstElementChild).toHaveStyle({ width: "40%" });
  });

  it("menghitung persentase dari max", () => {
    render(<Progress value={5} max={20} showValue />);
    expect(screen.getByText("25%")).toBeInTheDocument();
  });

  it("membatasi nilai di luar rentang 0–100%", () => {
    const { rerender } = render(<Progress value={150} />);
    expect(screen.getByRole("progressbar").firstElementChild).toHaveStyle({ width: "100%" });
    rerender(<Progress value={-10} />);
    expect(screen.getByRole("progressbar").firstElementChild).toHaveStyle({ width: "0%" });
  });

  it("tanpa value: indeterminate tanpa aria-valuenow dan tanpa persentase", () => {
    render(<Progress showValue />);
    const bar = screen.getByRole("progressbar");
    expect(bar).not.toHaveAttribute("aria-valuenow");
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  it("label menjadi nama aksesibel", () => {
    render(<Progress value={10} label="Unggah" />);
    expect(screen.getByRole("progressbar", { name: "Unggah" })).toBeInTheDocument();
  });
});
