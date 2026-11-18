import { fireEvent, render, screen } from "@testing-library/react";
import { Slider } from "./Slider";

describe("Slider", () => {
  it("memakai range input dengan min, max, step", () => {
    render(<Slider min={10} max={50} step={5} />);
    const input = screen.getByRole("slider");
    expect(input).toHaveAttribute("min", "10");
    expect(input).toHaveAttribute("max", "50");
    expect(input).toHaveAttribute("step", "5");
  });

  it("nilai awal default ke min; defaultValue menimpanya", () => {
    const { unmount } = render(<Slider min={10} />);
    expect(screen.getByRole("slider")).toHaveValue("10");
    unmount();
    render(<Slider defaultValue={30} />);
    expect(screen.getByRole("slider")).toHaveValue("30");
  });

  it("perubahan memanggil onValueChange dengan angka", () => {
    const onValueChange = vi.fn();
    render(<Slider onValueChange={onValueChange} />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "42" } });
    expect(onValueChange).toHaveBeenCalledWith(42);
    expect(screen.getByRole("slider")).toHaveValue("42");
  });

  it("terkontrol: nilai mengikuti prop", () => {
    const onValueChange = vi.fn();
    render(<Slider value={20} onValueChange={onValueChange} />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "60" } });
    expect(onValueChange).toHaveBeenCalledWith(60);
    expect(screen.getByRole("slider")).toHaveValue("20");
  });

  it("label terhubung ke slider dan showValue menampilkan nilai", () => {
    render(<Slider label="Volume" defaultValue={7} showValue />);
    expect(screen.getByLabelText("Volume")).toBe(screen.getByRole("slider"));
    expect(screen.getByText("7")).toBeInTheDocument();
  });

  it("menghitung --slider-percent dan aman saat min = max", () => {
    const { rerender } = render(<Slider min={0} max={200} defaultValue={50} />);
    expect(screen.getByRole("slider").style.getPropertyValue("--slider-percent")).toBe("25%");
    rerender(<Slider min={5} max={5} value={5} onValueChange={() => {}} />);
    expect(screen.getByRole("slider").style.getPropertyValue("--slider-percent")).toBe("0%");
  });

  it("disabled", () => {
    render(<Slider disabled />);
    expect(screen.getByRole("slider")).toBeDisabled();
  });
});
