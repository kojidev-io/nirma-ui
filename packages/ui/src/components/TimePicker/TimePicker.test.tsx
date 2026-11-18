import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TimePicker } from "./TimePicker";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2024, 1, 15, 8, 5));
});
afterEach(() => vi.useRealTimers());

const field = () => document.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!;

describe("TimePicker", () => {
  it("placeholder lalu nilai 24 jam", () => {
    const { unmount } = render(<TimePicker />);
    expect(field()).toHaveTextContent("Pilih waktu...");
    unmount();
    render(<TimePicker defaultValue="13:05" />);
    expect(field()).toHaveTextContent("13:05");
  });

  it.each([
    ["00:00", "12:00 AM"],
    ["09:05", "09:05 AM"],
    ["12:00", "12:00 PM"],
    ["13:05", "01:05 PM"],
    ["23:59", "11:59 PM"],
  ])("use12Hours: %s ditampilkan %s", (value, shown) => {
    render(<TimePicker defaultValue={value} use12Hours />);
    expect(field()).toHaveTextContent(shown);
  });

  it("klik membuka dialog TimeView; memilih jam memperbarui nilai tanpa menutup", async () => {
    const onChange = vi.fn();
    render(<TimePicker defaultValue="09:30" onChange={onChange} />);
    await userEvent.click(field());
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.click(screen.getAllByRole("button", { name: "17" })[0]);
    expect(onChange).toHaveBeenCalledWith("17:30");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(field()).toHaveTextContent("17:30");
  });

  it("tombol Pilih menutup dialog", async () => {
    render(<TimePicker defaultValue="09:30" />);
    await userEvent.click(field());
    await userEvent.click(screen.getByRole("button", { name: "Pilih" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("Esc dan klik di luar menutup dialog", async () => {
    render(<div><TimePicker /><p>luar</p></div>);
    await userEvent.click(field());
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.click(field());
    await userEvent.click(screen.getByText("luar"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("preset di bawah input: Sekarang dan jam tetap", async () => {
    const onChange = vi.fn();
    render(<TimePicker onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Sekarang" }));
    expect(onChange).toHaveBeenLastCalledWith("08:05");
    await userEvent.click(screen.getByRole("button", { name: "13:00" }));
    expect(onChange).toHaveBeenLastCalledWith("13:00");
  });

  it("showPresets=false menyembunyikan preset", () => {
    render(<TimePicker showPresets={false} />);
    expect(screen.queryByRole("button", { name: "17:00" })).not.toBeInTheDocument();
  });

  it("tombol hapus mengosongkan nilai", async () => {
    const onChange = vi.fn();
    render(<TimePicker defaultValue="09:30" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Hapus waktu" }));
    expect(onChange).toHaveBeenCalledWith("");
    expect(field()).toHaveTextContent("Pilih waktu...");
  });

  it("isClearable=false menyembunyikan tombol hapus", () => {
    render(<TimePicker defaultValue="09:30" isClearable={false} />);
    expect(screen.queryByRole("button", { name: "Hapus waktu" })).not.toBeInTheDocument();
  });

  it("disabled tidak bisa dibuka", async () => {
    render(<TimePicker disabled defaultValue="09:30" />);
    await userEvent.click(field());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Hapus waktu" })).not.toBeInTheDocument();
  });

  it("terkontrol: tampilan mengikuti prop value", async () => {
    const onChange = vi.fn();
    render(<TimePicker value="09:30" onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "17:00" }));
    expect(onChange).toHaveBeenCalledWith("17:00");
    expect(field()).toHaveTextContent("09:30");
  });

  it("error menggantikan helperText; label dan tanda wajib", () => {
    render(<TimePicker label="Jam" required helperText="Bantuan" error="Salah" />);
    expect(screen.getByText("Jam")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
    expect(screen.queryByText("Bantuan")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Salah");
  });
});
