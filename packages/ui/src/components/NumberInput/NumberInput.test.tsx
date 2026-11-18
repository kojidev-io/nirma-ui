import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NumberInput } from "./NumberInput";

const input = () => screen.getByRole("spinbutton");

describe("NumberInput", () => {
  it("defaultValue ditampilkan dan diekspos lewat aria-valuenow", () => {
    render(<NumberInput defaultValue={5} min={0} max={10} />);
    expect(input()).toHaveValue("5");
    expect(input()).toHaveAttribute("aria-valuenow", "5");
    expect(input()).toHaveAttribute("aria-valuemin", "0");
    expect(input()).toHaveAttribute("aria-valuemax", "10");
  });

  it("tombol + dan − mengubah nilai sebesar step", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={5} step={2} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Tambah" }));
    expect(onValueChange).toHaveBeenLastCalledWith(7);
    await userEvent.click(screen.getByRole("button", { name: "Kurangi" }));
    await userEvent.click(screen.getByRole("button", { name: "Kurangi" }));
    expect(onValueChange).toHaveBeenLastCalledWith(3);
    expect(input()).toHaveValue("3");
  });

  it("tombol dinonaktifkan di batas min/max", () => {
    const { rerender } = render(<NumberInput defaultValue={0} min={0} max={3} />);
    expect(screen.getByRole("button", { name: "Kurangi" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Tambah" })).toBeEnabled();
    rerender(<NumberInput value={3} min={0} max={3} />);
    expect(screen.getByRole("button", { name: "Tambah" })).toBeDisabled();
  });

  it("ArrowUp/ArrowDown mengubah nilai", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={1} onValueChange={onValueChange} />);
    input().focus();
    await userEvent.keyboard("{ArrowUp}{ArrowUp}{ArrowDown}");
    expect(onValueChange.mock.calls.map((c) => c[0])).toEqual([2, 3, 2]);
  });

  it("nilai dijepit ke min/max saat stepping dan saat commit", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={9} min={0} max={10} step={5} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Tambah" }));
    expect(onValueChange).toHaveBeenLastCalledWith(10);
    await userEvent.clear(input());
    await userEvent.type(input(), "999");
    await userEvent.tab();
    expect(onValueChange).toHaveBeenLastCalledWith(10);
    expect(input()).toHaveValue("10");
  });

  it("mengetik lalu blur memformat dan mengomit nilai", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput onValueChange={onValueChange} />);
    await userEvent.type(input(), "42");
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.tab();
    expect(onValueChange).toHaveBeenCalledWith(42);
  });

  it("Enter mengomit nilai", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput onValueChange={onValueChange} />);
    await userEvent.type(input(), "8{Enter}");
    expect(onValueChange).toHaveBeenCalledWith(8);
  });

  it("koma desimal diterima dan presisi mengikuti step", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput step={0.5} onValueChange={onValueChange} />);
    await userEvent.type(input(), "2,5");
    await userEvent.tab();
    expect(onValueChange).toHaveBeenCalledWith(2.5);
    expect(input()).toHaveValue("2.5");
  });

  it("precision eksplisit memformat angka", () => {
    render(<NumberInput defaultValue={3} precision={2} />);
    expect(input()).toHaveValue("3.00");
  });

  it("teks tidak valid dikembalikan ke nilai sebelumnya", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={7} onValueChange={onValueChange} />);
    await userEvent.clear(input());
    await userEvent.type(input(), "abc");
    await userEvent.tab();
    expect(input()).toHaveValue("7");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("dikosongkan menghasilkan null", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput defaultValue={7} onValueChange={onValueChange} />);
    await userEvent.clear(input());
    await userEvent.tab();
    expect(onValueChange).toHaveBeenCalledWith(null);
    expect(input()).toHaveValue("");
  });

  it("stepping dari kosong: mulai dari min bila ada, kalau tidak dari step", async () => {
    const a = vi.fn();
    const { unmount } = render(<NumberInput min={5} onValueChange={a} />);
    await userEvent.click(screen.getByRole("button", { name: "Tambah" }));
    expect(a).toHaveBeenCalledWith(5);
    unmount();
    const b = vi.fn();
    render(<NumberInput onValueChange={b} />);
    await userEvent.click(screen.getByRole("button", { name: "Tambah" }));
    expect(b).toHaveBeenCalledWith(1);
  });

  it("terkontrol: onValueChange dipanggil dengan nilai baru", async () => {
    const onValueChange = vi.fn();
    render(<NumberInput value={4} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Tambah" }));
    expect(onValueChange).toHaveBeenCalledWith(5);
  });

  it("terkontrol: tampilan tetap mengikuti prop value bila parent tidak menerima perubahan", async () => {
    render(<NumberInput value={4} onValueChange={() => {}} />);
    await userEvent.click(screen.getByRole("button", { name: "Tambah" }));
    expect(input()).toHaveValue("4");
  });

  it("showControls=false menyembunyikan tombol", () => {
    render(<NumberInput showControls={false} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("disabled dan readOnly tidak bisa di-step", async () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<NumberInput defaultValue={1} disabled onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: "Tambah" })).toBeDisabled();
    rerender(<NumberInput defaultValue={1} readOnly onValueChange={onValueChange} />);
    input().focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("label terhubung ke input", () => {
    render(<NumberInput label="Jumlah" required />);
    expect(screen.getByLabelText(/Jumlah/)).toBe(input());
  });

  it("error menggantikan helperText", () => {
    render(<NumberInput helperText="Bantuan" error="Salah" />);
    expect(screen.queryByText("Bantuan")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Salah");
    expect(input()).toHaveAttribute("aria-invalid", "true");
  });
});
