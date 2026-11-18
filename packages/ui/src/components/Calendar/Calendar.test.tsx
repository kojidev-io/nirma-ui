import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Calendar, formatDateStr, parseDateStr } from "./Calendar";

const NOW = new Date(2024, 1, 15, 10, 30); // 15 Feb 2024 (tahun kabisat), waktu lokal

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
});
afterEach(() => vi.useRealTimers());

const dayButtons = () => screen.getAllByRole("button", { name: /^\d+$/ });
const day = (n: number) => screen.getByRole("button", { name: String(n) });
const has = (el: HTMLElement, cls: string) => new RegExp(`_${cls}_`).test(el.className);
// Urutan tombol di header: [sebelumnya, judul bulan/tahun, berikutnya]
const header = () => screen.getAllByRole("button")[1];

describe("formatDateStr / parseDateStr", () => {
  it("format YYYY-MM-DD dengan padding nol", () => {
    expect(formatDateStr(new Date(2024, 0, 5))).toBe("2024-01-05");
    expect(formatDateStr(new Date(2024, 11, 31))).toBe("2024-12-31");
  });

  it("parse mengembalikan tanggal lokal", () => {
    const d = parseDateStr("2024-02-29")!;
    expect([d.getFullYear(), d.getMonth(), d.getDate()]).toEqual([2024, 1, 29]);
  });

  it("parse mengembalikan null untuk input tidak valid", () => {
    expect(parseDateStr("")).toBeNull();
    expect(parseDateStr(undefined)).toBeNull();
    expect(parseDateStr("2024-02")).toBeNull();
    expect(parseDateStr("abc-de-fg")).toBeNull();
  });

  it("format lalu parse bolak-balik konsisten", () => {
    expect(formatDateStr(parseDateStr("2023-12-01")!)).toBe("2023-12-01");
  });
});

describe("Calendar (single)", () => {
  it("menampilkan bulan dari value, atau bulan sekarang bila kosong", () => {
    const { unmount } = render(<Calendar defaultValue="2023-07-04" />);
    expect(header()).toHaveTextContent("Juli 2023");
    unmount();
    render(<Calendar />);
    expect(header()).toHaveTextContent("Februari 2024");
  });

  it("grid 35 sel; tahun kabisat memiliki tanggal 29 Februari, bukan kabisat tidak", () => {
    const { unmount } = render(<Calendar defaultValue="2024-02-10" />);
    expect(dayButtons()).toHaveLength(35);
    // 29 muncul dua kali: 29 Jan (bulan lalu) dan 29 Feb
    expect(screen.getAllByRole("button", { name: "29" })).toHaveLength(2);
    unmount();
    render(<Calendar defaultValue="2023-02-10" />);
    expect(screen.getAllByRole("button", { name: "29" })).toHaveLength(1);
  });

  it("bulan yang membutuhkan enam baris tetap memakai kelipatan 7", () => {
    // Juni 2024 dimulai Sabtu: 6 + 30 = 36 → 42 sel
    render(<Calendar defaultValue="2024-06-10" />);
    expect(dayButtons()).toHaveLength(42);
  });

  it("firstDayOfWeek=1 memulai header dari Senin", () => {
    const { rerender } = render(<Calendar firstDayOfWeek={0} />);
    const headers = () => ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((w) => screen.getByText(w));
    const order = () =>
      headers()
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        .map((e) => e.textContent);
    expect(order()[0]).toBe("Min");
    rerender(<Calendar firstDayOfWeek={1} />);
    expect(order()[0]).toBe("Sen");
    expect(order()[6]).toBe("Min");
  });

  it("klik hari memanggil onChange dengan YYYY-MM-DD", async () => {
    const onChange = vi.fn();
    render(<Calendar onChange={onChange} />);
    await userEvent.click(day(10));
    expect(onChange).toHaveBeenCalledWith("2024-02-10");
  });

  it("menandai hari terpilih dan hari ini", () => {
    render(<Calendar defaultValue="2024-02-10" />);
    expect(has(day(10), "selected")).toBe(true);
    expect(has(day(11), "selected")).toBe(false);
    expect(has(day(15), "isToday")).toBe(true);
  });

  it("terkontrol: pilihan mengikuti prop value", async () => {
    const onChange = vi.fn();
    render(<Calendar value="2024-02-10" onChange={onChange} />);
    await userEvent.click(day(20));
    expect(onChange).toHaveBeenCalledWith("2024-02-20");
    expect(has(day(10), "selected")).toBe(true);
    expect(has(day(20), "selected")).toBe(false);
  });

  it("navigasi bulan, termasuk lintas tahun", async () => {
    render(<Calendar defaultValue="2024-01-10" />);
    await userEvent.click(screen.getByRole("button", { name: "Bulan sebelumnya" }));
    expect(header()).toHaveTextContent("Desember 2023");
    await userEvent.click(screen.getByRole("button", { name: "Bulan berikutnya" }));
    await userEvent.click(screen.getByRole("button", { name: "Bulan berikutnya" }));
    expect(header()).toHaveTextContent("Februari 2024");
  });

  it("navigasi Desember → Januari tahun berikutnya", async () => {
    render(<Calendar defaultValue="2023-12-10" />);
    await userEvent.click(screen.getByRole("button", { name: "Bulan berikutnya" }));
    expect(header()).toHaveTextContent("Januari 2024");
  });

  it("minDate/maxDate menonaktifkan hari di luar batas", async () => {
    const onChange = vi.fn();
    render(<Calendar defaultValue="2024-02-10" minDate="2024-02-05" maxDate="2024-02-20" onChange={onChange} />);
    expect(day(4)).toBeDisabled();
    expect(day(5)).toBeEnabled();
    expect(day(20)).toBeEnabled();
    expect(day(21)).toBeDisabled();
    await userEvent.click(day(21));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("isDateDisabled kustom", async () => {
    const onChange = vi.fn();
    render(<Calendar isDateDisabled={(d) => d.endsWith("-13")} onChange={onChange} />);
    expect(day(13)).toBeDisabled();
    await userEvent.click(day(13));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("tombol Hari Ini memilih tanggal sekarang dan kembali ke bulan ini", async () => {
    const onChange = vi.fn();
    render(<Calendar defaultValue="2023-07-04" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Hari ini" }));
    expect(onChange).toHaveBeenCalledWith("2024-02-15");
    expect(header()).toHaveTextContent("Februari 2024");
  });

  it("showTodayButton=false menyembunyikan tombol", () => {
    render(<Calendar showTodayButton={false} />);
    expect(screen.queryByRole("button", { name: "Hari ini" })).not.toBeInTheDocument();
  });

  it("tombol Reset hanya muncul bila showClearButton dan onClear diberikan", async () => {
    const onClear = vi.fn();
    const { rerender } = render(<Calendar showClearButton />);
    expect(screen.queryByRole("button", { name: "Reset" })).not.toBeInTheDocument();
    rerender(<Calendar showClearButton onClear={onClear} />);
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  describe("tampilan bulan dan tahun", () => {
    it("klik header membuka pemilih bulan lalu tahun, lalu kembali", async () => {
      render(<Calendar defaultValue="2024-02-10" />);
      await userEvent.click(header());
      expect(screen.getByRole("button", { name: "Mar" })).toBeInTheDocument();
      await userEvent.click(header());
      expect(screen.getByRole("button", { name: "2020" })).toBeInTheDocument();
      expect(header()).toHaveTextContent("2016 - 2027");
      await userEvent.click(header());
      expect(dayButtons().length).toBeGreaterThan(0);
    });

    it("memilih tahun lalu bulan mengubah tampilan hari", async () => {
      render(<Calendar defaultValue="2024-02-10" />);
      await userEvent.click(header());
      await userEvent.click(header());
      await userEvent.click(screen.getByRole("button", { name: "2020" }));
      await userEvent.click(screen.getByRole("button", { name: "Ags" }));
      expect(header()).toHaveTextContent("Agustus 2020");
    });

    it("panah di tampilan tahun menggeser halaman 12 tahun", async () => {
      render(<Calendar defaultValue="2024-02-10" />);
      await userEvent.click(header());
      await userEvent.click(header());
      await userEvent.click(screen.getByRole("button", { name: "Bulan berikutnya" }));
      expect(header()).toHaveTextContent("2028 - 2039");
      await userEvent.click(screen.getByRole("button", { name: "Bulan sebelumnya" }));
      await userEvent.click(screen.getByRole("button", { name: "Bulan sebelumnya" }));
      expect(header()).toHaveTextContent("2004 - 2015");
    });
  });
});

describe("Calendar (range)", () => {
  const start = { startDate: "", endDate: "" };

  it("klik pertama menetapkan awal, klik kedua melengkapi rentang", async () => {
    const onRangeChange = vi.fn();
    render(<Calendar mode="range" defaultRangeValue={start} onRangeChange={onRangeChange} />);
    await userEvent.click(day(10));
    expect(onRangeChange).toHaveBeenLastCalledWith({ startDate: "2024-02-10", endDate: "" });
    await userEvent.click(day(20));
    expect(onRangeChange).toHaveBeenLastCalledWith({ startDate: "2024-02-10", endDate: "2024-02-20" });
  });

  it("klik kedua sebelum awal menukar urutan", async () => {
    const onRangeChange = vi.fn();
    render(<Calendar mode="range" onRangeChange={onRangeChange} />);
    await userEvent.click(day(20));
    await userEvent.click(day(10));
    expect(onRangeChange).toHaveBeenLastCalledWith({ startDate: "2024-02-10", endDate: "2024-02-20" });
  });

  it("klik setelah rentang lengkap memulai rentang baru", async () => {
    const onRangeChange = vi.fn();
    render(<Calendar mode="range" defaultRangeValue={{ startDate: "2024-02-05", endDate: "2024-02-08" }} onRangeChange={onRangeChange} />);
    await userEvent.click(day(12));
    expect(onRangeChange).toHaveBeenLastCalledWith({ startDate: "2024-02-12", endDate: "" });
  });

  it("menandai awal, akhir, dan hari di antaranya", () => {
    render(<Calendar mode="range" rangeValue={{ startDate: "2024-02-05", endDate: "2024-02-08" }} />);
    expect(has(day(5), "rangeStart")).toBe(true);
    expect(has(day(8), "rangeEnd")).toBe(true);
    expect(has(day(6), "rangeBetween")).toBe(true);
    expect(has(day(7), "rangeBetween")).toBe(true);
    expect(has(day(9), "rangeBetween")).toBe(false);
  });

  it("hover setelah memilih awal menampilkan pratinjau rentang", async () => {
    render(<Calendar mode="range" rangeValue={{ startDate: "2024-02-05", endDate: "" }} />);
    await userEvent.hover(day(9));
    expect(has(day(7), "rangeHoverPreview")).toBe(true);
    expect(has(day(10), "rangeHoverPreview")).toBe(false);
  });

  it("hari yang dinonaktifkan tidak bisa menjadi batas rentang", async () => {
    const onRangeChange = vi.fn();
    render(<Calendar mode="range" minDate="2024-02-10" onRangeChange={onRangeChange} />);
    await userEvent.click(day(5));
    expect(onRangeChange).not.toHaveBeenCalled();
  });

  it("view awal mengikuti startDate", () => {
    render(<Calendar mode="range" defaultRangeValue={{ startDate: "2023-07-04", endDate: "" }} />);
    expect(header()).toHaveTextContent("Juli 2023");
  });

  it("tombol Hari Ini pada mode range hanya memindahkan tampilan, tidak mengubah rentang", async () => {
    const onRangeChange = vi.fn();
    render(<Calendar mode="range" defaultRangeValue={{ startDate: "2023-07-04", endDate: "" }} onRangeChange={onRangeChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Hari ini" }));
    expect(header()).toHaveTextContent("Februari 2024");
    expect(onRangeChange).not.toHaveBeenCalled();
  });
});
