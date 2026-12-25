import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Navbar, NavbarLink } from "./Navbar";

describe("Navbar", () => {
  const setup = () =>
    render(
      <Navbar brand="NirmaUI" actions={<button>Masuk</button>}>
        <NavbarLink href="/a" active>A</NavbarLink>
        <NavbarLink href="/b">B</NavbarLink>
      </Navbar>
    );

  it("merender brand, tautan, dan aksi di landmark navigasi", () => {
    setup();
    expect(screen.getByText("NirmaUI")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Navigasi utama" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Masuk" })).toBeInTheDocument();
  });

  it("link aktif memakai aria-current=page, lainnya tidak", () => {
    setup();
    expect(screen.getByRole("link", { name: "A" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "B" })).not.toHaveAttribute("aria-current");
  });

  it("tombol menu mengubah aria-expanded dan labelnya", async () => {
    setup();
    const burger = screen.getByRole("button", { name: "Buka menu" });
    expect(burger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(burger);
    expect(screen.getByRole("button", { name: "Tutup menu" })).toHaveAttribute("aria-expanded", "true");
  });
});
