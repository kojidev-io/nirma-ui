import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Rating } from "./Rating";

describe("Rating", () => {
  it("merender radiogroup dengan sejumlah bintang max", () => {
    render(<Rating max={4} />);
    expect(screen.getByRole("radiogroup", { name: "Penilaian" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(4);
  });

  it("klik bintang menetapkan nilai", async () => {
    const onValueChange = vi.fn();
    render(<Rating onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "3 dari 5" }));
    expect(onValueChange).toHaveBeenCalledWith(3);
    expect(screen.getByRole("radio", { name: "3 dari 5" })).toHaveAttribute("aria-checked", "true");
  });

  it("allowClear: klik bintang yang sama mengosongkan; allowClear=false tidak", async () => {
    const { unmount } = render(<Rating defaultValue={2} />);
    await userEvent.click(screen.getByRole("radio", { name: "2 dari 5" }));
    expect(screen.getByRole("radio", { name: "2 dari 5" })).toHaveAttribute("aria-checked", "false");
    unmount();
    render(<Rating defaultValue={2} allowClear={false} />);
    await userEvent.click(screen.getByRole("radio", { name: "2 dari 5" }));
    expect(screen.getByRole("radio", { name: "2 dari 5" })).toHaveAttribute("aria-checked", "true");
  });

  it("roving tabindex: bintang pertama tabbable saat kosong, bintang terpilih saat ada nilai", () => {
    const { unmount } = render(<Rating />);
    expect(screen.getByRole("radio", { name: "1 dari 5" })).toHaveAttribute("tabindex", "0");
    unmount();
    render(<Rating defaultValue={3} />);
    expect(screen.getByRole("radio", { name: "3 dari 5" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("radio", { name: "1 dari 5" })).toHaveAttribute("tabindex", "-1");
  });

  it("keyboard: panah menambah/mengurangi dalam batas, Home/End", async () => {
    const onValueChange = vi.fn();
    render(<Rating defaultValue={5} onValueChange={onValueChange} />);
    screen.getByRole("radio", { name: "5 dari 5" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith(5);
    await userEvent.keyboard("{ArrowLeft}");
    expect(onValueChange).toHaveBeenLastCalledWith(4);
    await userEvent.keyboard("{Home}");
    expect(onValueChange).toHaveBeenLastCalledWith(0);
    await userEvent.keyboard("{End}");
    expect(onValueChange).toHaveBeenLastCalledWith(5);
  });

  it("keyboard memindahkan fokus ke bintang baru", async () => {
    render(<Rating defaultValue={2} />);
    screen.getByRole("radio", { name: "2 dari 5" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(screen.getByRole("radio", { name: "3 dari 5" })).toHaveFocus());
  });

  it("readOnly: role img dengan label nilai, tanpa tombol", () => {
    render(<Rating value={3} readOnly />);
    expect(screen.getByRole("img", { name: "Penilaian: 3 dari 5" })).toBeInTheDocument();
    expect(screen.queryByRole("radio")).not.toBeInTheDocument();
  });

  it("disabled: tidak bisa diubah", async () => {
    const onValueChange = vi.fn();
    render(<Rating disabled onValueChange={onValueChange} />);
    screen.getAllByRole("radio").forEach((r) => expect(r).toBeDisabled());
    await userEvent.click(screen.getByRole("radio", { name: "2 dari 5" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
