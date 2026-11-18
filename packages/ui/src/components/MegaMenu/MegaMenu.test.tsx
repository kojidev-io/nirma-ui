import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MegaMenu, type MegaMenuItem } from "./MegaMenu";

const make = (onClick = vi.fn()): MegaMenuItem[] => [
  {
    label: "Produk",
    sections: [
      { title: "Komponen", links: [{ label: "Button", description: "Aksi", href: "/button" }, { label: "Input", onClick }] },
      { title: "Template", links: [{ label: "Dashboard", href: "/dash" }] },
    ],
    featured: <p>Baru: Menubar</p>,
  },
  { label: "Harga", href: "/harga" },
  { label: "Dokumen", sections: [{ links: [{ label: "Mulai", href: "/mulai" }] }] },
];

describe("MegaMenu", () => {
  it("item dengan sections menjadi tombol disclosure; item biasa menjadi tautan", () => {
    render(<MegaMenu items={make()} aria-label="Utama" />);
    expect(screen.getByRole("button", { name: "Produk" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("link", { name: "Harga" })).toHaveAttribute("href", "/harga");
  });

  it("klik membuka panel berisi kolom, judul, deskripsi, dan konten featured", async () => {
    render(<MegaMenu items={make()} openOnHover={false} />);
    await userEvent.click(screen.getByRole("button", { name: "Produk" }));
    expect(screen.getByRole("button", { name: "Produk" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Komponen")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Button/ })).toHaveAccessibleName(/Aksi/);
    expect(screen.getByText("Baru: Menubar")).toBeInTheDocument();
  });

  it("memilih tautan memanggil onClick dan menutup panel", async () => {
    const onClick = vi.fn();
    render(<MegaMenu items={make(onClick)} openOnHover={false} />);
    await userEvent.click(screen.getByRole("button", { name: "Produk" }));
    await userEvent.click(screen.getByRole("button", { name: "Input" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Komponen")).not.toBeInTheDocument();
  });

  it("hover membuka panel dan meninggalkan area menutupnya", async () => {
    render(<MegaMenu items={make()} />);
    await userEvent.hover(screen.getByRole("button", { name: "Produk" }));
    expect(screen.getByText("Komponen")).toBeInTheDocument();
    await userEvent.unhover(screen.getByRole("navigation"));
    expect(screen.queryByText("Komponen")).not.toBeInTheDocument();
  });

  it("Esc menutup panel dan mengembalikan fokus ke pemicu; panah kanan/kiri pindah antar item", async () => {
    render(<MegaMenu items={make()} openOnHover={false} />);
    await userEvent.click(screen.getByRole("button", { name: "Produk" }));
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByText("Komponen")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Produk" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("link", { name: "Harga" })).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByRole("button", { name: "Produk" })).toHaveFocus();
  });
});
