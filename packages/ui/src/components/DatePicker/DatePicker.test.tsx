import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DatePicker } from "./DatePicker";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2024, 1, 15, 10, 30));
});
afterEach(() => vi.useRealTimers());

const field = () => document.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!;

describe("DatePicker", () => {
  it("menampilkan placeholder, lalu tanggal terformat Indonesia", () => {
    const { unmount } = render(<DatePicker />);
    expect(field()).toHaveTextContent("Pilih tanggal...");
    unmount();
    render(<DatePicker defaultValue="2024-03-05" />);
    expect(field()).toHaveTextContent("5 Maret 2024");
  });

  it("formatDisplay kustom", () => {
    render(<DatePicker defaultValue="2024-03-05" formatDisplay={(d) => `[${d}]`} />);
    expect(field()).toHaveTextContent("[2024-03-05]");
  });

  it("klik membuka dialog kalender dengan aria-expanded", async () => {
    render(<DatePicker defaultValue="2024-03-05" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(field());
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(field()).toHaveAttribute("aria-expanded", "true");
  });

  it("memilih hari menetapkan nilai, menutup dialog, dan memanggil onChange", async () => {
    const onChange = vi.fn();
    render(<DatePicker defaultValue="2024-03-05" onChange={onChange} />);
    await userEvent.click(field());
    await userEvent.click(screen.getByRole("button", { name: "20" }));
    expect(onChange).toHaveBeenCalledWith("2024-03-20");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(field()).toHaveTextContent("20 Maret 2024");
  });

  it("Esc dan klik di luar menutup dialog", async () => {
    render(<div><DatePicker /><p>luar</p></div>);
    await userEvent.click(field());
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(field());
    await userEvent.click(screen.getByText("luar"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("preset: Hari ini, Besok, +7, +30 (termasuk melewati akhir bulan Februari kabisat)", async () => {
    const onChange = vi.fn();
    render(<DatePicker onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Hari ini" }));
    expect(onChange).toHaveBeenLastCalledWith("2024-02-15");
    await userEvent.click(screen.getByRole("button", { name: "Besok" }));
    expect(onChange).toHaveBeenLastCalledWith("2024-02-16");
    await userEvent.click(screen.getByRole("button", { name: "+7 Hari" }));
    expect(onChange).toHaveBeenLastCalledWith("2024-02-22");
    await userEvent.click(screen.getByRole("button", { name: "+30 Hari" }));
    expect(onChange).toHaveBeenLastCalledWith("2024-03-16");
  });

  it("showPresets=false menyembunyikan preset", () => {
    render(<DatePicker showPresets={false} />);
    expect(screen.queryByRole("button", { name: "Besok" })).not.toBeInTheDocument();
  });

  it("tombol hapus mengosongkan nilai tanpa membuka dialog", async () => {
    const onChange = vi.fn();
    render(<DatePicker defaultValue="2024-03-05" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Hapus tanggal" }));
    expect(onChange).toHaveBeenCalledWith("");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(field()).toHaveTextContent("Pilih tanggal...");
  });

  it("isClearable=false menyembunyikan tombol hapus", () => {
    render(<DatePicker defaultValue="2024-03-05" isClearable={false} />);
    expect(screen.queryByRole("button", { name: "Hapus tanggal" })).not.toBeInTheDocument();
  });

  it("minDate/maxDate diteruskan ke kalender", async () => {
    render(<DatePicker defaultValue="2024-03-15" minDate="2024-03-10" />);
    await userEvent.click(field());
    expect(screen.getByRole("button", { name: "9" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "10" })).toBeEnabled();
  });

  it("Reset di dalam kalender mengosongkan nilai dan menutup dialog", async () => {
    const onChange = vi.fn();
    render(<DatePicker defaultValue="2024-03-05" onChange={onChange} />);
    await userEvent.click(field());
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(onChange).toHaveBeenCalledWith("");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("disabled tidak bisa dibuka dan menyembunyikan preset serta tombol hapus", async () => {
    render(<DatePicker disabled defaultValue="2024-03-05" />);
    await userEvent.click(field());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Besok" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Hapus tanggal" })).not.toBeInTheDocument();
  });

  it("klik label membuka dialog; tanda wajib tampil", async () => {
    render(<DatePicker label="Tanggal lahir" required />);
    await userEvent.click(screen.getByText("Tanggal lahir"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("error menggantikan helperText dan menandai aria-invalid", () => {
    render(<DatePicker helperText="Bantuan" error="Wajib" />);
    expect(screen.queryByText("Bantuan")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Wajib");
    expect(field()).toHaveAttribute("aria-invalid", "true");
  });

  it("terkontrol: tampilan mengikuti prop value", async () => {
    const onChange = vi.fn();
    render(<DatePicker value="2024-03-05" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Besok" }));
    expect(onChange).toHaveBeenCalledWith("2024-02-16");
    expect(field()).toHaveTextContent("5 Maret 2024");
  });

  it("meneruskan ref ke elemen pembungkus", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<DatePicker ref={ref} id="dp" />);
    expect(ref.current).toHaveAttribute("id", "dp");
  });

});
