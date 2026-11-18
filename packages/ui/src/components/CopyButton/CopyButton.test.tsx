import { act, fireEvent, render, screen } from "@testing-library/react";
import { CopyButton } from "./CopyButton";

const mockClipboard = (impl: () => Promise<void> = () => Promise.resolve()) => {
  const writeText = vi.fn(impl);
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
  return writeText;
};

describe("CopyButton", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("menyalin value, memanggil onCopied, lalu kembali normal setelah timeout", async () => {
    const writeText = mockClipboard();
    const onCopied = vi.fn();
    render(<CopyButton value="halo" label="Salin" timeout={1000} onCopied={onCopied} />);

    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });
    expect(writeText).toHaveBeenCalledWith("halo");
    expect(onCopied).toHaveBeenCalledWith("halo");
    expect(screen.getByText("Tersalin")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByText("Salin")).toBeInTheDocument();
  });

  it("tombol ikon saja punya aria-label", () => {
    mockClipboard();
    render(<CopyButton value="x" />);
    expect(screen.getByRole("button", { name: "Salin" })).toBeInTheDocument();
  });

  it("memakai fallback execCommand saat clipboard API gagal", async () => {
    mockClipboard(() => Promise.reject(new Error("denied")));
    const exec = vi.fn(() => true);
    (document as unknown as { execCommand: typeof exec }).execCommand = exec;
    const onCopied = vi.fn();
    render(<CopyButton value="x" onCopied={onCopied} />);
    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });
    expect(exec).toHaveBeenCalledWith("copy");
    expect(onCopied).toHaveBeenCalled();
  });
});
