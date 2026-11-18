import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { Input } from "./Input";

describe("Input", () => {
  it("mengetik memanggil onChange dan onValueChange", async () => {
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(<Input aria-label="n" onChange={onChange} onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole("textbox"), "ab");
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenLastCalledWith("ab");
  });

  it("defaultValue (uncontrolled) menjadi nilai awal", () => {
    render(<Input aria-label="n" defaultValue="halo" />);
    expect(screen.getByRole("textbox")).toHaveValue("halo");
  });

  it("controlled: nilai mengikuti prop", async () => {
    function C() {
      const [v, setV] = useState("a");
      return <Input aria-label="n" value={v} onValueChange={setV} />;
    }
    render(<C />);
    await userEvent.type(screen.getByRole("textbox"), "b");
    expect(screen.getByRole("textbox")).toHaveValue("ab");
  });

  it("menampilkan label dan tanda wajib", () => {
    render(<Input label="Nama" required />);
    expect(screen.getByText("Nama")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeRequired();
  });

  it("label terhubung ke input (getByLabelText)", () => {
    render(<Input label="Nama" />);
    expect(screen.getByLabelText("Nama")).toBeInTheDocument();
  });

  it("helperText tampil; error menggantikannya dan menandai aria-invalid", () => {
    const { rerender } = render(<Input aria-label="n" helperText="Bantuan" />);
    expect(screen.getByText("Bantuan")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "false");
    rerender(<Input aria-label="n" helperText="Bantuan" error="Salah" />);
    expect(screen.queryByText("Bantuan")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Salah");
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("isClearable: tombol hapus muncul hanya saat ada nilai dan tidak disabled", async () => {
    const { rerender } = render(<Input aria-label="n" isClearable />);
    expect(screen.queryByRole("button", { name: "Clear input" })).not.toBeInTheDocument();
    await userEvent.type(screen.getByRole("textbox"), "x");
    expect(screen.getByRole("button", { name: "Clear input" })).toBeInTheDocument();
    rerender(<Input aria-label="n" isClearable disabled />);
    expect(screen.queryByRole("button", { name: "Clear input" })).not.toBeInTheDocument();
  });

  it("tombol hapus (uncontrolled) mengosongkan nilai, memicu onChange, dan memfokuskan input", async () => {
    const onChange = vi.fn();
    const onClear = vi.fn();
    render(<Input aria-label="n" isClearable defaultValue="abc" onChange={onChange} onClear={onClear} />);
    await userEvent.click(screen.getByRole("button", { name: "Clear input" }));
    expect(screen.getByRole("textbox")).toHaveValue("");
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalled();
    expect(screen.getByRole("textbox")).toHaveFocus();
  });

  it("tombol hapus (controlled) memanggil onValueChange dengan string kosong", async () => {
    const onValueChange = vi.fn();
    render(<Input aria-label="n" isClearable value="abc" onValueChange={onValueChange} onChange={() => {}} />);
    await userEvent.click(screen.getByRole("button", { name: "Clear input" }));
    expect(onValueChange).toHaveBeenCalledWith("");
  });

  it("menampilkan ikon kiri dan kanan", () => {
    render(<Input aria-label="n" leftIcon={<i>L</i>} rightIcon={<i>R</i>} />);
    expect(screen.getByText("L")).toBeInTheDocument();
    expect(screen.getByText("R")).toBeInTheDocument();
  });

  it("disabled dan ref diteruskan", () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<Input aria-label="n" ref={ref} disabled />);
    expect(ref.current).toBeDisabled();
  });
});
