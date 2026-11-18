import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DateTimePicker } from "./DateTimePicker";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2024, 1, 15, 10, 30));
});
afterEach(() => vi.useRealTimers());

const field = () => document.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!;
const dialog = () => within(screen.getByRole("dialog"));
// Hari di kalender selalu muncul lebih dulu di DOM daripada daftar jam/menit yang bernama sama ("20").
const calendarDay = (n: number) => dialog().getAllByRole("button", { name: String(n) })[0];
const hour = (n: number) => within(screen.getByText("Jam").parentElement as HTMLElement).getByRole("button", { name: String(n) });

describe("DateTimePicker", () => {
  it("placeholder lalu nilai terformat dengan jam", () => {
    const { unmount } = render(<DateTimePicker />);
    expect(field()).toHaveTextContent("Pilih tanggal & waktu...");
    unmount();
    render(<DateTimePicker defaultValue="2024-03-05 14:20" />);
    expect(field()).toHaveTextContent("5 Mar 2024, 14:20");
  });

  it("menerima format ISO dengan T", () => {
    render(<DateTimePicker defaultValue="2024-03-05T14:20" />);
    expect(field()).toHaveTextContent("5 Mar 2024, 14:20");
  });

  it("nilai hanya tanggal memakai jam bawaan 09:00", () => {
    render(<DateTimePicker defaultValue="2024-03-05" />);
    expect(field()).toHaveTextContent("5 Mar 2024, 09:00");
  });

  it("formatDisplay kustom", () => {
    render(<DateTimePicker defaultValue="2024-03-05 14:20" formatDisplay={(v) => `«${v}»`} />);
    expect(field()).toHaveTextContent("«2024-03-05 14:20»");
  });

  it("membuka dialog dua panel: kalender dan pemilih waktu", async () => {
    render(<DateTimePicker defaultValue="2024-03-05 14:20" />);
    await userEvent.click(field());
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(dialog().getByText("Jam")).toBeInTheDocument();
    expect(dialog().getByRole("button", { name: "Bulan berikutnya" })).toBeInTheDocument();
  });

  it("perubahan di dialog baru berlaku setelah Terapkan", async () => {
    const onChange = vi.fn();
    render(<DateTimePicker defaultValue="2024-03-05 14:20" onChange={onChange} />);
    await userEvent.click(field());
    await userEvent.click(calendarDay(20));
    await userEvent.click(hour(17));
    expect(onChange).not.toHaveBeenCalled();
    expect(dialog().getByText("20 Mar 2024, 17:20")).toBeInTheDocument();
    await userEvent.click(dialog().getByRole("button", { name: "Terapkan" }));
    expect(onChange).toHaveBeenCalledWith("2024-03-20 17:20");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(field()).toHaveTextContent("20 Mar 2024, 17:20");
  });

  it("Batal membuang perubahan sementara", async () => {
    const onChange = vi.fn();
    render(<DateTimePicker defaultValue="2024-03-05 14:20" onChange={onChange} />);
    await userEvent.click(field());
    await userEvent.click(calendarDay(20));
    await userEvent.click(dialog().getByRole("button", { name: "Batal" }));
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.click(field());
    expect(dialog().getByText("5 Mar 2024, 14:20")).toBeInTheDocument();
  });

  it("dibuka tanpa nilai: ringkasan memakai sekarang", async () => {
    render(<DateTimePicker />);
    await userEvent.click(field());
    expect(dialog().getByText("15 Feb 2024, 10:30")).toBeInTheDocument();
  });

  it("Esc dan klik di luar menutup dialog", async () => {
    render(<div><DateTimePicker /><p>luar</p></div>);
    await userEvent.click(field());
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(field());
    await userEvent.click(screen.getByText("luar"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  describe("preset", () => {
    const click = (name: string) => userEvent.click(screen.getByRole("button", { name }));

    it("Sekarang, Hari ini 09:00, Hari ini 17:00", async () => {
      const onChange = vi.fn();
      render(<DateTimePicker onChange={onChange} />);
      await click("Sekarang");
      expect(onChange).toHaveBeenLastCalledWith("2024-02-15 10:30");
      await click("Hari ini 09:00");
      expect(onChange).toHaveBeenLastCalledWith("2024-02-15 09:00");
      await click("Hari ini 17:00");
      expect(onChange).toHaveBeenLastCalledWith("2024-02-15 17:00");
    });

    it("Besok 09:00 dan +24 Jam", async () => {
      const onChange = vi.fn();
      render(<DateTimePicker onChange={onChange} />);
      await click("Besok 09:00");
      expect(onChange).toHaveBeenLastCalledWith("2024-02-16 09:00");
      await click("+24 Jam");
      expect(onChange).toHaveBeenLastCalledWith("2024-02-16 10:30");
    });

    it("+24 Jam melewati akhir Februari kabisat", async () => {
      vi.setSystemTime(new Date(2024, 1, 28, 22, 0));
      const onChange = vi.fn();
      render(<DateTimePicker onChange={onChange} />);
      await click("+24 Jam");
      expect(onChange).toHaveBeenLastCalledWith("2024-02-29 22:00");
      vi.setSystemTime(new Date(2024, 1, 29, 22, 0));
      await click("Besok 09:00");
      expect(onChange).toHaveBeenLastCalledWith("2024-03-01 09:00");
    });

    it("showPresets=false menyembunyikan preset", () => {
      render(<DateTimePicker showPresets={false} />);
      expect(screen.queryByRole("button", { name: "Sekarang" })).not.toBeInTheDocument();
    });
  });

  it("tombol hapus mengosongkan nilai", async () => {
    const onChange = vi.fn();
    render(<DateTimePicker defaultValue="2024-03-05 14:20" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Hapus tanggal & waktu" }));
    expect(onChange).toHaveBeenCalledWith("");
    expect(field()).toHaveTextContent("Pilih tanggal & waktu...");
  });

  it("minDate diteruskan ke kalender", async () => {
    render(<DateTimePicker defaultValue="2024-03-15 10:00" minDate="2024-03-10" />);
    await userEvent.click(field());
    expect(calendarDay(9)).toBeDisabled();
    expect(calendarDay(10)).toBeEnabled();
  });

  it("use12Hours menampilkan tombol AM/PM", async () => {
    render(<DateTimePicker defaultValue="2024-03-05 14:20" use12Hours />);
    await userEvent.click(field());
    expect(dialog().getByRole("button", { name: "PM" })).toBeInTheDocument();
  });

  it("disabled tidak bisa dibuka", async () => {
    render(<DateTimePicker disabled />);
    await userEvent.click(field());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("terkontrol: tampilan mengikuti prop value", async () => {
    const onChange = vi.fn();
    render(<DateTimePicker value="2024-03-05 14:20" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Besok 09:00" }));
    expect(onChange).toHaveBeenCalledWith("2024-02-16 09:00");
    expect(field()).toHaveTextContent("5 Mar 2024, 14:20");
  });

  it("error menggantikan helperText dan menandai aria-invalid", () => {
    render(<DateTimePicker helperText="Bantuan" error="Salah" />);
    expect(screen.queryByText("Bantuan")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Salah");
    expect(field()).toHaveAttribute("aria-invalid", "true");
  });
});
