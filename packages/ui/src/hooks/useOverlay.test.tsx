import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useOverlay } from "./useOverlay";

function Panel({ open, onClose, closeOnEsc }: { open: boolean; onClose: () => void; closeOnEsc?: boolean }) {
  const ref = useOverlay({ open, onClose, closeOnEsc });
  return open ? (
    <div ref={ref} tabIndex={-1} data-testid="panel">
      <button>satu</button>
      <button>dua</button>
    </div>
  ) : null;
}

describe("useOverlay", () => {
  it("memfokuskan elemen fokusable pertama saat dibuka", () => {
    render(<Panel open onClose={() => {}} />);
    expect(screen.getByRole("button", { name: "satu" })).toHaveFocus();
  });

  it("panel tanpa elemen fokusable memfokuskan panel itu sendiri", () => {
    function Empty() {
      const ref = useOverlay({ open: true, onClose: () => {} });
      return <div ref={ref} tabIndex={-1} data-testid="p" />;
    }
    render(<Empty />);
    expect(screen.getByTestId("p")).toHaveFocus();
  });

  it("Esc memanggil onClose, kecuali dinonaktifkan", async () => {
    const onClose = vi.fn();
    const { rerender } = render(<Panel open onClose={onClose} />);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
    rerender(<Panel open onClose={onClose} closeOnEsc={false} />);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("onClose terbaru selalu dipakai tanpa memasang ulang listener", async () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(<Panel open onClose={first} />);
    rerender(<Panel open onClose={second} />);
    await userEvent.keyboard("{Escape}");
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it("Tab berputar (focus trap) di dalam panel", async () => {
    render(<Panel open onClose={() => {}} />);
    screen.getByRole("button", { name: "dua" }).focus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "satu" })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole("button", { name: "dua" })).toHaveFocus();
  });

  it("mengunci scroll body lalu memulihkan nilai sebelumnya", () => {
    document.body.style.overflow = "scroll";
    const { rerender } = render(<Panel open onClose={() => {}} />);
    expect(document.body.style.overflow).toBe("hidden");
    rerender(<Panel open={false} onClose={() => {}} />);
    expect(document.body.style.overflow).toBe("scroll");
    document.body.style.overflow = "";
  });

  it("mengembalikan fokus ke elemen sebelumnya saat ditutup", () => {
    const outside = document.createElement("button");
    document.body.appendChild(outside);
    outside.focus();
    const { rerender } = render(<Panel open onClose={() => {}} />);
    rerender(<Panel open={false} onClose={() => {}} />);
    expect(outside).toHaveFocus();
    outside.remove();
  });

  it("tidak melakukan apa pun saat tertutup", () => {
    const before = document.body.style.overflow;
    render(<Panel open={false} onClose={() => {}} />);
    expect(document.body.style.overflow).toBe(before);
  });
});
