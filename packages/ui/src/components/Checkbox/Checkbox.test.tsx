import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("label membungkus input sehingga dapat ditemukan lewat label", () => {
    render(<Checkbox label="Setuju" />);
    expect(screen.getByRole("checkbox", { name: "Setuju" })).not.toBeChecked();
  });

  it("klik mengubah status dan memanggil onChange serta onCheckedChange", async () => {
    const onChange = vi.fn();
    const onCheckedChange = vi.fn();
    render(<Checkbox label="A" onChange={onChange} onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox")).toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("klik teks label juga mengubah status", async () => {
    render(<Checkbox label="Setuju" />);
    await userEvent.click(screen.getByText("Setuju"));
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("defaultChecked menjadi status awal", () => {
    render(<Checkbox label="A" defaultChecked />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("terkontrol: status mengikuti prop checked", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox label="A" checked={false} onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("indeterminate: properti DOM, aria-checked=mixed, dan ikon strip", () => {
    const { container, rerender } = render(<Checkbox label="A" indeterminate />);
    const input = screen.getByRole("checkbox") as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
    expect(input).toHaveAttribute("aria-checked", "mixed");
    expect(container.querySelector("line")).toBeInTheDocument();
    rerender(<Checkbox label="A" />);
    expect(input.indeterminate).toBe(false);
  });

  it("disabled tidak bisa diubah", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox label="A" disabled onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("menampilkan deskripsi dan meneruskan ref", () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<Checkbox ref={ref} label="A" description="Penjelasan" />);
    expect(screen.getByText("Penjelasan")).toBeInTheDocument();
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });
});
