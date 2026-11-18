import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DateRangePicker } from "./DateRangePicker";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2024, 1, 15, 10, 30));
});
afterEach(() => vi.useRealTimers());

const field = () => document.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!;

describe("DateRangePicker", () => {
  it("menampilkan placeholder awal dan akhir", () => {
    render(<DateRangePicker />);
    expect(field()).toHaveTextContent("Mulai");
    expect(field()).toHaveTextContent("Selesai");
  });

  it("placeholder kustom", () => {
    render(<DateRangePicker startPlaceholder="Dari" endPlaceholder="Sampai" />);
    expect(field()).toHaveTextContent("Dari");
    expect(field()).toHaveTextContent("Sampai");
  });

  it("menampilkan rentang terformat dan jumlah hari (inklusif)", () => {
    render(<DateRangePicker defaultValue={{ startDate: "2024-02-01", endDate: "2024-02-10" }} />);
    expect(field()).toHaveTextContent("1 Feb 2024");
    expect(field()).toHaveTextContent("10 Feb 2024");
    expect(field()).toHaveTextContent("10 hari");
  });

  it("rentang satu hari dihitung 1 hari; menembus akhir Februari kabisat", () => {
    const { unmount } = render(<DateRangePicker defaultValue={{ startDate: "2024-02-15", endDate: "2024-02-15" }} />);
    expect(field()).toHaveTextContent("1 hari");
    unmount();
    render(<DateRangePicker defaultValue={{ startDate: "2024-02-28", endDate: "2024-03-01" }} />);
    expect(field()).toHaveTextContent("3 hari");
  });

  it("tanpa tanggal akhir tidak menampilkan jumlah hari", () => {
    render(<DateRangePicker defaultValue={{ startDate: "2024-02-01", endDate: "" }} />);
    expect(field()).not.toHaveTextContent(/hari/);
  });

  it("formatDisplay kustom", () => {
    render(<DateRangePicker defaultValue={{ startDate: "2024-02-01", endDate: "2024-02-02" }} formatDisplay={(d) => `<${d}>`} />);
    expect(field()).toHaveTextContent("<2024-02-01>");
  });

  it("memilih dua hari melengkapi rentang dan menutup dialog hanya setelah lengkap", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker onChange={onChange} />);
    await userEvent.click(field());
    await userEvent.click(screen.getByRole("button", { name: "10" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "20" }));
    expect(onChange).toHaveBeenLastCalledWith({ startDate: "2024-02-10", endDate: "2024-02-20" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("preset 7 hari terakhir berakhir hari ini dan mencakup 7 hari", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "7 Hari Terakhir" }));
    expect(onChange).toHaveBeenLastCalledWith({ startDate: "2024-02-09", endDate: "2024-02-15" });
  });

  it("preset 30 dan 90 hari menembus batas bulan", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "30 Hari Terakhir" }));
    expect(onChange).toHaveBeenLastCalledWith({ startDate: "2024-01-17", endDate: "2024-02-15" });
    await userEvent.click(screen.getByRole("button", { name: "90 Hari" }));
    expect(onChange).toHaveBeenLastCalledWith({ startDate: "2023-11-18", endDate: "2024-02-15" });
  });

  it("preset Bulan Ini mencakup 1 hingga hari terakhir bulan (29 Feb kabisat)", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Bulan Ini" }));
    expect(onChange).toHaveBeenLastCalledWith({ startDate: "2024-02-01", endDate: "2024-02-29" });
  });

  it("tombol hapus mengosongkan rentang tanpa membuka dialog", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker defaultValue={{ startDate: "2024-02-01", endDate: "2024-02-05" }} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Hapus rentang" }));
    expect(onChange).toHaveBeenCalledWith({ startDate: "", endDate: "" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("tombol hapus dapat dioperasikan dengan keyboard", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker defaultValue={{ startDate: "2024-02-01", endDate: "2024-02-05" }} onChange={onChange} />);
    screen.getByRole("button", { name: "Hapus rentang" }).focus();
    await userEvent.keyboard("{Enter}");
    expect(onChange).toHaveBeenCalledWith({ startDate: "", endDate: "" });
  });

  it("Esc menutup dialog; klik di luar menutup dialog", async () => {
    render(<div><DateRangePicker /><p>luar</p></div>);
    await userEvent.click(field());
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(field());
    await userEvent.click(screen.getByText("luar"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("showPresets=false dan disabled menyembunyikan preset", () => {
    const { unmount } = render(<DateRangePicker showPresets={false} />);
    expect(screen.queryByRole("button", { name: "Bulan Ini" })).not.toBeInTheDocument();
    unmount();
    render(<DateRangePicker disabled />);
    expect(screen.queryByRole("button", { name: "Bulan Ini" })).not.toBeInTheDocument();
    expect(field()).toBeDisabled();
  });

  it("terkontrol: tampilan mengikuti prop value", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker value={{ startDate: "2024-02-01", endDate: "2024-02-05" }} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Bulan Ini" }));
    expect(onChange).toHaveBeenCalled();
    expect(field()).toHaveTextContent("1 Feb 2024");
    expect(field()).toHaveTextContent("5 Feb 2024");
  });

  it("error menggantikan helperText", () => {
    render(<DateRangePicker helperText="Bantuan" error="Salah" />);
    expect(screen.queryByText("Bantuan")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Salah");
    expect(field()).toHaveAttribute("aria-invalid", "true");
  });
});
