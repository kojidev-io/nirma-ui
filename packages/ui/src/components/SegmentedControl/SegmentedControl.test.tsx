import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SegmentedControl } from "./SegmentedControl";

const options = [
  { label: "Harian", value: "d" },
  { label: "Mingguan", value: "w", disabled: true },
  { label: "Bulanan", value: "m" },
];

describe("SegmentedControl", () => {
  it("segmen aktif pertama yang tidak disabled menjadi default", () => {
    render(<SegmentedControl options={options} />);
    expect(screen.getByRole("radio", { name: "Harian" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "Harian" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("radio", { name: "Bulanan" })).toHaveAttribute("tabindex", "-1");
  });

  it("defaultValue menentukan segmen awal", () => {
    render(<SegmentedControl options={options} defaultValue="m" />);
    expect(screen.getByRole("radio", { name: "Bulanan" })).toHaveAttribute("aria-checked", "true");
  });

  it("klik segmen memanggil onValueChange", async () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl options={options} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "Bulanan" }));
    expect(onValueChange).toHaveBeenCalledWith("m");
    expect(screen.getByRole("radio", { name: "Bulanan" })).toHaveAttribute("aria-checked", "true");
  });

  it("segmen disabled tidak bisa dipilih", async () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl options={options} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "Mingguan" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("terkontrol: nilai mengikuti prop", async () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl options={options} value="d" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "Bulanan" }));
    expect(onValueChange).toHaveBeenCalledWith("m");
    expect(screen.getByRole("radio", { name: "Harian" })).toHaveAttribute("aria-checked", "true");
  });

  it("keyboard: panah berputar dan melewati segmen disabled, fokus mengikuti", async () => {
    render(<SegmentedControl options={options} />);
    screen.getByRole("radio", { name: "Harian" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("radio", { name: "Bulanan" })).toHaveFocus());
    expect(screen.getByRole("radio", { name: "Bulanan" })).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("radio", { name: "Harian" })).toHaveFocus());
  });

  it("Home dan End", async () => {
    render(<SegmentedControl options={options} />);
    screen.getByRole("radio", { name: "Harian" }).focus();
    await userEvent.keyboard("{End}");
    await waitFor(() => expect(screen.getByRole("radio", { name: "Bulanan" })).toHaveFocus());
    await userEvent.keyboard("{Home}");
    await waitFor(() => expect(screen.getByRole("radio", { name: "Harian" })).toHaveFocus());
  });

  it("disabled menonaktifkan semua segmen", () => {
    render(<SegmentedControl options={options} disabled />);
    screen.getAllByRole("radio").forEach((r) => expect(r).toBeDisabled());
  });

  it("opsi kosong tidak crash", () => {
    render(<SegmentedControl options={[]} />);
    expect(screen.getByRole("radiogroup")).toBeEmptyDOMElement();
  });
});
