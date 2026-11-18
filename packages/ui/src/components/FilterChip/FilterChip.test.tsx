import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FilterChip } from "./FilterChip";

describe("FilterChip", () => {
  it("toggle tidak terkontrol mengubah aria-pressed dan memanggil onChange/onClick", async () => {
    const onChange = vi.fn();
    const onClick = vi.fn();
    render(<FilterChip label="Aktif" onChange={onChange} onClick={onClick} />);
    const chip = screen.getByRole("button", { name: "Aktif" });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(onChange).toHaveBeenCalledWith(true);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("defaultActive menjadi status awal", () => {
    render(<FilterChip label="A" defaultActive />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("terkontrol: status mengikuti prop active", async () => {
    const onChange = vi.fn();
    render(<FilterChip label="A" active={false} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
  });

  it("menampilkan count, termasuk nol", () => {
    const { rerender } = render(<FilterChip label="A" count={3} />);
    expect(screen.getByText("3")).toBeInTheDocument();
    rerender(<FilterChip label="A" count={0} />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("tombol hapus hanya muncul saat aktif dan tidak memicu toggle", async () => {
    const onClear = vi.fn();
    const onChange = vi.fn();
    const { rerender } = render(<FilterChip label="A" onClear={onClear} onChange={onChange} />);
    expect(screen.queryByLabelText("Remove filter")).not.toBeInTheDocument();
    rerender(<FilterChip label="A" active onClear={onClear} onChange={onChange} />);
    await userEvent.click(screen.getByLabelText("Remove filter"));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("disabled tidak bisa diklik", async () => {
    const onChange = vi.fn();
    render(<FilterChip label="A" disabled onChange={onChange} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onChange).not.toHaveBeenCalled();
  });
});
