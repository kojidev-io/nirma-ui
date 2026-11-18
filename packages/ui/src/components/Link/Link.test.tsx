import { render, screen } from "@testing-library/react";
import { Link } from "./Link";

describe("Link", () => {
  it("merender anchor dengan href", () => {
    render(<Link href="/docs">Docs</Link>);
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
  });

  it("tautan eksternal membuka tab baru dengan rel aman", () => {
    render(<Link href="https://example.com" external>Situs</Link>);
    const a = screen.getByRole("link", { name: "Situs" });
    expect(a).toHaveAttribute("target", "_blank");
    expect(a).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("tautan internal tidak memakai target", () => {
    render(<Link href="/a">A</Link>);
    expect(screen.getByRole("link")).not.toHaveAttribute("target");
  });

  it("meneruskan ref dan className", () => {
    const ref = { current: null as HTMLAnchorElement | null };
    render(<Link ref={ref} href="/" className="x">A</Link>);
    expect(ref.current).toBeInstanceOf(HTMLAnchorElement);
    expect(ref.current).toHaveClass("x");
  });
});
