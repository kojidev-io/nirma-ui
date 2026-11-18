import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TimeView, parseTimeString } from "./TimeView";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2024, 1, 15, 14, 45));
});
afterEach(() => vi.useRealTimers());

const column = (title: string) => within(screen.getByText(title).parentElement as HTMLElement);

describe("parseTimeString", () => {
  it("memparse HH:mm", () => {
    expect(parseTimeString("09:05")).toEqual({ hour: 9, minute: 5 });
  });

  it("tanpa nilai memakai waktu sekarang", () => {
    expect(parseTimeString()).toEqual({ hour: 14, minute: 45 });
    expect(parseTimeString("")).toEqual({ hour: 14, minute: 45 });
  });

  it("menjepit nilai di luar rentang", () => {
    expect(parseTimeString("99:99")).toEqual({ hour: 23, minute: 59 });
    expect(parseTimeString("-5:-5")).toEqual({ hour: 0, minute: 0 });
  });

  it("nilai tidak valid memakai default aman", () => {
    expect(parseTimeString("ab:cd")).toEqual({ hour: 12, minute: 0 });
    expect(parseTimeString("07")).toEqual({ hour: 7, minute: 0 });
  });
});

describe("TimeView", () => {
  it("menampilkan 24 jam dan 60 menit secara default", () => {
    render(<TimeView value="09:30" />);
    expect(column("Jam").getAllByRole("button")).toHaveLength(24);
    expect(column("Menit").getAllByRole("button")).toHaveLength(60);
  });

  it("minuteStep membatasi daftar menit", () => {
    render(<TimeView value="09:30" minuteStep={15} />);
    expect(column("Menit").getAllByRole("button").map((b) => b.textContent)).toEqual(["00", "15", "30", "45"]);
  });

  it("klik jam mempertahankan menit, klik menit mempertahankan jam", async () => {
    const onChange = vi.fn();
    render(<TimeView value="09:30" onChange={onChange} />);
    await userEvent.click(column("Jam").getByRole("button", { name: "17" }));
    expect(onChange).toHaveBeenLastCalledWith("17:30");
    await userEvent.click(column("Menit").getByRole("button", { name: "05" }));
    expect(onChange).toHaveBeenLastCalledWith("09:05");
  });

  it("header digital menampilkan jam dan menit 24 jam", () => {
    const { container } = render(<TimeView value="07:08" />);
    expect(container.textContent).toContain("07");
    expect(screen.queryByRole("button", { name: /AM|PM/ })).not.toBeInTheDocument();
  });

  it.each([
    ["00:15", "12", "AM"],
    ["09:00", "09", "AM"],
    ["12:00", "12", "PM"],
    ["13:30", "01", "PM"],
    ["23:59", "11", "PM"],
  ])("mode 12 jam: %s tampil sebagai %s %s", (value, h12, suffix) => {
    const { container } = render(<TimeView value={value} use12Hours />);
    expect(screen.getByRole("button", { name: suffix })).toBeInTheDocument();
    expect(container.querySelector("div")!.textContent!.startsWith(h12)).toBe(true);
  });

  it("toggle AM/PM menggeser 12 jam dan mempertahankan menit", async () => {
    const onChange = vi.fn();
    const { rerender } = render(<TimeView value="09:30" use12Hours onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "AM" }));
    expect(onChange).toHaveBeenLastCalledWith("21:30");
    rerender(<TimeView value="21:30" use12Hours onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "PM" }));
    expect(onChange).toHaveBeenLastCalledWith("09:30");
  });

  it("toggle di tepi: 00:xx ↔ 12:xx", async () => {
    const onChange = vi.fn();
    render(<TimeView value="00:10" use12Hours onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "AM" }));
    expect(onChange).toHaveBeenLastCalledWith("12:10");
  });

  it("Sekarang dan Waktu Saat Ini memakai jam sekarang", async () => {
    const onChange = vi.fn();
    render(<TimeView value="09:30" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Sekarang" }));
    expect(onChange).toHaveBeenLastCalledWith("14:45");
    await userEvent.click(screen.getByRole("button", { name: "Waktu Saat Ini" }));
    expect(onChange).toHaveBeenLastCalledWith("14:45");
  });

  it("preset waktu tetap", async () => {
    const onChange = vi.fn();
    render(<TimeView value="09:30" onChange={onChange} />);
    for (const p of ["09:00", "12:00", "14:00", "17:00", "20:00"]) {
      await userEvent.click(screen.getByRole("button", { name: p }));
      expect(onChange).toHaveBeenLastCalledWith(p);
    }
  });

  it("showPresets=false menyembunyikan preset", () => {
    render(<TimeView value="09:30" showPresets={false} />);
    expect(screen.queryByRole("button", { name: "Sekarang" })).not.toBeInTheDocument();
  });

  it("tombol Pilih hanya ada bila onConfirm diberikan", async () => {
    const onConfirm = vi.fn();
    const { rerender } = render(<TimeView value="09:30" />);
    expect(screen.queryByRole("button", { name: "Pilih" })).not.toBeInTheDocument();
    rerender(<TimeView value="09:30" onConfirm={onConfirm} />);
    await userEvent.click(screen.getByRole("button", { name: "Pilih" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
