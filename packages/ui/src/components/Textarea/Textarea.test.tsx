import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Textarea } from "./Textarea";

describe("Textarea", () => {
  it("mengetik memanggil onChange dan onValueChange", async () => {
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(<Textarea aria-label="t" onChange={onChange} onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole("textbox"), "hi");
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenLastCalledWith("hi");
  });

  it("showCount menghitung karakter (uncontrolled) dengan dan tanpa maxLength", async () => {
    const { rerender } = render(<Textarea aria-label="t" showCount />);
    await userEvent.type(screen.getByRole("textbox"), "abc");
    expect(screen.getByText("3 karakter")).toBeInTheDocument();
    rerender(<Textarea aria-label="t" showCount maxLength={10} />);
    expect(screen.getByText("3 / 10")).toBeInTheDocument();
  });

  it("showCount mengikuti panjang defaultValue dan value terkontrol", () => {
    const { rerender } = render(<Textarea aria-label="t" showCount defaultValue="halo" />);
    expect(screen.getByText("4 karakter")).toBeInTheDocument();
    rerender(<Textarea aria-label="t" showCount value="xy" onChange={() => {}} />);
    expect(screen.getByText("2 karakter")).toBeInTheDocument();
  });

  it("maxLength dibatasi oleh browser pada elemen", () => {
    render(<Textarea aria-label="t" maxLength={5} />);
    expect(screen.getByRole("textbox")).toHaveAttribute("maxlength", "5");
  });

  it("error menggantikan helperText dan menandai aria-invalid", () => {
    const { rerender } = render(<Textarea aria-label="t" helperText="Bantuan" />);
    expect(screen.getByText("Bantuan")).toBeInTheDocument();
    rerender(<Textarea aria-label="t" helperText="Bantuan" error="Salah" />);
    expect(screen.queryByText("Bantuan")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Salah");
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("rows bawaan 3 dan resize mengikuti prop; autoResize mematikan resize", () => {
    const { rerender } = render(<Textarea aria-label="t" />);
    expect(screen.getByRole("textbox")).toHaveAttribute("rows", "3");
    expect(screen.getByRole("textbox")).toHaveStyle({ resize: "vertical" });
    rerender(<Textarea aria-label="t" resize="none" />);
    expect(screen.getByRole("textbox")).toHaveStyle({ resize: "none" });
    rerender(<Textarea aria-label="t" autoResize />);
    expect(screen.getByRole("textbox")).toHaveStyle({ resize: "none" });
  });

  it("label dan tanda wajib", () => {
    render(<Textarea label="Catatan" required />);
    expect(screen.getByText("Catatan")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeRequired();
  });
});
