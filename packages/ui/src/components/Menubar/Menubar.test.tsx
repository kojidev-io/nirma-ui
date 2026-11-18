import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Menubar, type MenubarMenu } from "./Menubar";

const make = (onPick = vi.fn()): MenubarMenu[] => [
  { label: "Berkas", items: [{ label: "Baru", onSelect: onPick }, { label: "Ekspor", children: [{ label: "PDF", onSelect: onPick }] }] },
  { label: "Edit", items: [{ label: "Salin", onSelect: onPick }] },
  { label: "Lihat", disabled: true, items: [] },
];

describe("Menubar", () => {
  it("role menubar dengan pemicu menuitem; menu tertutup di awal", () => {
    render(<Menubar menus={make()} aria-label="Utama" />);
    expect(screen.getByRole("menubar", { name: "Utama" })).toBeInTheDocument();
    expect(screen.getAllByRole("menuitem")).toHaveLength(3);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("klik membuka menu; memilih item memanggil onSelect dan menutup", async () => {
    const onPick = vi.fn();
    render(<Menubar menus={make(onPick)} />);
    await userEvent.click(screen.getByRole("menuitem", { name: "Berkas" }));
    expect(screen.getByRole("menuitem", { name: "Berkas" })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("menuitem", { name: "Baru" }));
    expect(onPick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("saat satu menu terbuka, hover pemicu lain berpindah menu", async () => {
    render(<Menubar menus={make()} />);
    await userEvent.click(screen.getByRole("menuitem", { name: "Berkas" }));
    await userEvent.hover(screen.getByRole("menuitem", { name: "Edit" }));
    expect(screen.getByRole("menuitem", { name: "Salin" })).toBeInTheDocument();
    expect(screen.queryByRole("menuitem", { name: "Baru" })).not.toBeInTheDocument();
  });

  it("keyboard: ArrowRight berpindah pemicu (melompati disabled); ArrowDown membuka dan fokus item pertama", async () => {
    render(<Menubar menus={make()} />);
    screen.getByRole("menuitem", { name: "Berkas" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("menuitem", { name: "Berkas" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Baru" })).toHaveFocus();
  });

  it("ArrowRight di dalam menu berpindah ke menu berikutnya; Esc menutup dan fokus kembali ke pemicu", async () => {
    render(<Menubar menus={make()} />);
    screen.getByRole("menuitem", { name: "Berkas" }).focus();
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("menuitem", { name: "Salin" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
  });

  it("submenu di dalam menubar tetap berfungsi", async () => {
    render(<Menubar menus={make()} />);
    await userEvent.click(screen.getByRole("menuitem", { name: "Berkas" }));
    screen.getByRole("menuitem", { name: /Ekspor/ }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("menuitem", { name: "PDF" })).toHaveFocus();
  });
});
