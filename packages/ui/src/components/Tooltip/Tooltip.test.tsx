import { act, fireEvent, render, screen } from "@testing-library/react";
import { Tooltip } from "./Tooltip";

describe("Tooltip", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const setup = (props: Partial<React.ComponentProps<typeof Tooltip>> = {}) =>
    render(<Tooltip content="Bantuan" {...props}><button>Tombol</button></Tooltip>);

  it("muncul setelah delay saat hover dan terhubung via aria-describedby", () => {
    setup({ delay: 200 });
    const btn = screen.getByRole("button");
    fireEvent.mouseEnter(btn.parentElement!);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(200);
    });
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Bantuan");
    expect(btn).toHaveAttribute("aria-describedby", tip.id);
  });

  it("mouse keluar sebelum delay membatalkan tooltip", () => {
    setup({ delay: 200 });
    const wrapper = screen.getByRole("button").parentElement!;
    fireEvent.mouseEnter(wrapper);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    fireEvent.mouseLeave(wrapper);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("fokus menampilkan, blur menyembunyikan", () => {
    setup({ delay: 0 });
    const btn = screen.getByRole("button");
    fireEvent.focus(btn);
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    fireEvent.blur(btn);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("Esc menyembunyikan tooltip", () => {
    setup({ delay: 0 });
    const btn = screen.getByRole("button");
    fireEvent.focus(btn);
    act(() => {
      vi.advanceTimersByTime(0);
    });
    fireEvent.keyDown(btn, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("disabled tidak pernah menampilkan tooltip", () => {
    setup({ disabled: true, delay: 0 });
    fireEvent.mouseEnter(screen.getByRole("button").parentElement!);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("aria-describedby bawaan pemicu dipertahankan saat tooltip tertutup", () => {
    render(<Tooltip content="x"><button aria-describedby="lain">B</button></Tooltip>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-describedby", "lain");
  });
});
