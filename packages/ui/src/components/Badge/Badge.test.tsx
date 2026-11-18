import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("merender children dan ikon", () => {
    render(<Badge icon={<i>I</i>}>Baru</Badge>);
    expect(screen.getByText("Baru")).toBeInTheDocument();
    expect(screen.getByText("I")).toBeInTheDocument();
  });

  it("tanpa onRemove tidak ada tombol hapus", () => {
    render(<Badge>A</Badge>);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("onRemove menampilkan tombol hapus yang memanggil handler", async () => {
    const onRemove = vi.fn();
    render(<Badge onRemove={onRemove}>A</Badge>);
    await userEvent.click(screen.getByRole("button", { name: "Hapus" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("dot dan ping menambah indikator", () => {
    const { container, rerender } = render(<Badge>A</Badge>);
    const base = container.querySelectorAll("span span").length;
    rerender(<Badge dot>A</Badge>);
    const withDot = container.querySelectorAll("span span").length;
    rerender(<Badge dot ping>A</Badge>);
    const withPing = container.querySelectorAll("span span").length;
    expect(withDot).toBeGreaterThan(base);
    expect(withPing).toBeGreaterThan(withDot);
  });

  it("meneruskan ref", () => {
    const ref = { current: null as HTMLSpanElement | null };
    render(<Badge ref={ref}>A</Badge>);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
