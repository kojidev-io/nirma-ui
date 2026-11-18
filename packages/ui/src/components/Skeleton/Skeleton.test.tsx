import { render } from "@testing-library/react";
import { Skeleton } from "./Skeleton";

describe("Skeleton", () => {
  it("disembunyikan dari teknologi bantu", () => {
    const { container } = render(<Skeleton />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("lines > 1 merender banyak baris dengan baris terakhir 60%", () => {
    const { container } = render(<Skeleton lines={3} />);
    const rows = container.firstElementChild!.children;
    expect(rows).toHaveLength(3);
    expect(rows[0]).toHaveStyle({ width: "100%" });
    expect(rows[2]).toHaveStyle({ width: "60%" });
  });

  it("width dan height angka menjadi px", () => {
    const { container } = render(<Skeleton shape="rect" width={120} height={40} />);
    expect(container.firstElementChild).toHaveStyle({ width: "120px", height: "40px" });
  });

  it("circle default 40px dan saling meminjam dimensi", () => {
    const { container, rerender } = render(<Skeleton shape="circle" />);
    expect(container.firstElementChild).toHaveStyle({ width: "40px", height: "40px" });
    rerender(<Skeleton shape="circle" width={64} />);
    expect(container.firstElementChild).toHaveStyle({ width: "64px", height: "64px" });
  });

  it("lines=1 pada text merender satu elemen tunggal", () => {
    const { container } = render(<Skeleton lines={1} />);
    expect(container.firstElementChild!.children).toHaveLength(0);
  });
});
