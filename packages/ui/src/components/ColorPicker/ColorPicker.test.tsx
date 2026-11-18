import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ColorPicker, normalizeHex } from "./ColorPicker";

const trigger = () => screen.getByRole("button", { name: /Pilih warna/ });

describe("normalizeHex", () => {
  it("menerima 3 dan 6 digit dengan atau tanpa #", () => {
    expect(normalizeHex("#abc")).toBe("#aabbcc");
    expect(normalizeHex("FF0000")).toBe("#ff0000");
    expect(normalizeHex("#12")).toBeNull();
    expect(normalizeHex("zzzzzz")).toBeNull();
  });
});

describe("ColorPicker", () => {
  it("menampilkan hex dan panel tertutup di awal", () => {
    render(<ColorPicker defaultValue="#ff0000" />);
    expect(trigger()).toHaveTextContent("#ff0000");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
  });

  it("klik membuka panel; Esc menutup dan fokus kembali ke trigger", async () => {
    render(<ColorPicker />);
    await userEvent.click(trigger());
    expect(screen.getByRole("dialog", { name: "Pilih warna" })).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger()).toHaveFocus();
  });

  it("memilih preset memanggil onChange dengan hex", async () => {
    const onChange = vi.fn();
    render(<ColorPicker defaultValue="#000000" presets={["#16a34a", "#dc2626"]} onChange={onChange} />);
    await userEvent.click(trigger());
    await userEvent.click(screen.getByRole("button", { name: "#dc2626" }));
    expect(onChange).toHaveBeenCalledWith("#dc2626");
    expect(trigger()).toHaveTextContent("#dc2626");
    expect(screen.getByRole("button", { name: "#dc2626" })).toHaveAttribute("aria-pressed", "true");
  });

  it("input hex: Enter menerapkan nilai valid (termasuk 3 digit)", async () => {
    const onChange = vi.fn();
    render(<ColorPicker defaultValue="#000000" onChange={onChange} />);
    await userEvent.click(trigger());
    const input = screen.getByLabelText("Kode hex");
    await userEvent.clear(input);
    await userEvent.type(input, "#0f0{Enter}");
    expect(onChange).toHaveBeenLastCalledWith("#00ff00");
  });

  it("input hex tidak valid ditandai dan tidak mengubah nilai", async () => {
    const onChange = vi.fn();
    render(<ColorPicker defaultValue="#112233" onChange={onChange} />);
    await userEvent.click(trigger());
    const input = screen.getByLabelText("Kode hex");
    await userEvent.clear(input);
    await userEvent.type(input, "xyz{Enter}");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("slider hue mengubah warna; keyboard pada area mengubah saturasi/kecerahan", async () => {
    const onChange = vi.fn();
    render(<ColorPicker defaultValue="#ff0000" onChange={onChange} />);
    await userEvent.click(trigger());
    fireEvent.change(screen.getByRole("slider", { name: "Rona" }), { target: { value: "120" } });
    expect(onChange).toHaveBeenLastCalledWith("#00ff00");
    const area = screen.getByRole("slider", { name: "Area warna" });
    area.focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(onChange.mock.calls.length).toBeGreaterThan(1);
    expect(area).toHaveAttribute("aria-valuenow", "98");
  });

  it("name membuat input hidden; disabled mencegah buka", async () => {
    const { container } = render(<ColorPicker defaultValue="#ff0000" name="warna" disabled />);
    expect(container.querySelector('input[type="hidden"][name="warna"]')).toHaveValue("#ff0000");
    await userEvent.click(trigger());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
