import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider, useToast, type ToastOptions } from "./Toast";

let api: ReturnType<typeof useToast>;
function Capture() {
  api = useToast();
  return null;
}

const setup = (props: Partial<React.ComponentProps<typeof ToastProvider>> = {}) =>
  render(
    <ToastProvider {...props}>
      <Capture />
    </ToastProvider>
  );

const show = (opts: ToastOptions) => {
  let id = 0;
  act(() => {
    id = api.toast(opts);
  });
  return id;
};

describe("Toast", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("menampilkan toast dengan judul dan deskripsi di region notifikasi", () => {
    setup();
    show({ title: "Tersimpan", description: "Perubahan disimpan" });
    expect(screen.getByRole("region", { name: "Notifikasi" })).toBeInTheDocument();
    expect(screen.getByText("Tersimpan")).toBeInTheDocument();
    expect(screen.getByText("Perubahan disimpan")).toBeInTheDocument();
  });

  it("hilang otomatis setelah duration", () => {
    setup({ duration: 1000 });
    show({ title: "A" });
    act(() => {
      vi.advanceTimersByTime(999);
    });
    expect(screen.getByText("A")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.queryByText("A")).not.toBeInTheDocument();
  });

  it("duration 0 tidak hilang otomatis", () => {
    setup();
    show({ title: "Tetap", duration: 0 });
    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(screen.getByText("Tetap")).toBeInTheDocument();
  });

  it("hover menjeda timer dan keluar melanjutkannya", () => {
    setup({ duration: 1000 });
    show({ title: "A" });
    const toast = screen.getByRole("status");
    fireEvent.mouseEnter(toast);
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText("A")).toBeInTheDocument();
    fireEvent.mouseLeave(toast);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText("A")).not.toBeInTheDocument();
  });

  it("tombol tutup dan dismiss(id) menghapus toast", async () => {
    vi.useRealTimers();
    setup({ duration: 0 });
    show({ title: "A" });
    const id = show({ title: "B" });
    await userEvent.click(screen.getAllByRole("button", { name: "Tutup notifikasi" })[0]);
    expect(screen.queryByText("A")).not.toBeInTheDocument();
    act(() => api.dismiss(id));
    expect(screen.queryByText("B")).not.toBeInTheDocument();
  });

  it("maxToasts membuang yang tertua", () => {
    setup({ maxToasts: 2, duration: 0 });
    show({ title: "1" });
    show({ title: "2" });
    show({ title: "3" });
    expect(screen.queryByText("1")).not.toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("role alert untuk danger/warning, status untuk lainnya", () => {
    setup({ duration: 0 });
    show({ title: "d", variant: "danger" });
    show({ title: "s", variant: "success" });
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    expect(screen.getAllByRole("status")).toHaveLength(1);
  });

  it("id toast bertambah unik", () => {
    setup({ duration: 0 });
    const a = show({ title: "a" });
    const b = show({ title: "b" });
    expect(b).toBeGreaterThan(a);
  });

  it("useToast di luar provider melempar error", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Capture />)).toThrow(/ToastProvider/);
  });
});
