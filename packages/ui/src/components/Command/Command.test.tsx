import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { CommandPalette, type CommandItem } from "./Command";

const make = (over: Partial<Record<string, () => void>> = {}): CommandItem[] => [
  { id: "new", group: "Aksi", label: "Buat proyek", onSelect: over.new },
  { id: "find", group: "Aksi", label: "Cari berkas", keywords: ["search"], onSelect: over.find },
  { id: "off", group: "Akun", label: "Keluar", disabled: true, onSelect: over.off },
  { id: "prof", group: "Akun", label: "Profil", description: "Lihat akun", onSelect: over.prof },
];

function Harness({ items, initial = true, hotkey }: { items: CommandItem[]; initial?: boolean; hotkey?: string | false }) {
  const [open, setOpen] = useState(initial);
  return <CommandPalette open={open} onOpenChange={setOpen} items={items} hotkey={hotkey} />;
}

describe("CommandPalette", () => {
  it("tidak merender apa pun saat tertutup", () => {
    render(<Harness items={make()} initial={false} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("menampilkan item terkelompok dalam listbox", () => {
    render(<Harness items={make()} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(4);
    expect(screen.getByRole("group", { name: "Aksi" })).toBeInTheDocument();
  });

  it("memfilter berdasarkan label, deskripsi, dan keywords (tanpa membedakan huruf besar)", async () => {
    render(<Harness items={make()} />);
    const input = screen.getByRole("combobox");
    await userEvent.type(input, "SEARCH");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Cari berkas"]);
    await userEvent.clear(input);
    await userEvent.type(input, "lihat");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["ProfilLihat akun"]);
  });

  it("menampilkan teks kosong saat tidak ada hasil", async () => {
    render(<Harness items={make()} />);
    await userEvent.type(screen.getByRole("combobox"), "zzzz");
    expect(screen.getByText("Tidak ada hasil.")).toBeInTheDocument();
  });

  it("ArrowDown berpindah aktif dan melewati item disabled; Enter menjalankan", async () => {
    const find = vi.fn();
    const prof = vi.fn();
    render(<Harness items={make({ find, prof })} />);
    const input = screen.getByRole("combobox");
    expect(screen.getAllByRole("option")[0]).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Enter}");
    expect(find).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(prof).not.toHaveBeenCalled();
    expect(input).toBeDefined();
  });

  it("ArrowDown dari item sebelum yang disabled langsung ke item sesudahnya", async () => {
    const prof = vi.fn();
    render(<Harness items={make({ prof })} />);
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(prof).toHaveBeenCalledTimes(1);
  });

  it("ArrowUp dari awal berputar ke item terakhir yang aktif", async () => {
    const prof = vi.fn();
    render(<Harness items={make({ prof })} />);
    await userEvent.keyboard("{ArrowUp}{Enter}");
    expect(prof).toHaveBeenCalledTimes(1);
  });

  it("mengklik item disabled tidak menjalankan apa pun", async () => {
    const off = vi.fn();
    render(<Harness items={make({ off })} />);
    await userEvent.click(screen.getByRole("option", { name: "Keluar" }));
    expect(off).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("aria-activedescendant mengikuti item aktif", async () => {
    render(<Harness items={make()} />);
    const input = screen.getByRole("combobox");
    const first = screen.getAllByRole("option")[0];
    expect(input).toHaveAttribute("aria-activedescendant", first.id);
    await userEvent.keyboard("{ArrowDown}");
    expect(input).toHaveAttribute("aria-activedescendant", screen.getAllByRole("option")[1].id);
  });

  it("Esc menutup palet", async () => {
    render(<Harness items={make()} />);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("Ctrl+K membuka dan menutup", async () => {
    render(<Harness items={make()} initial={false} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("hotkey=false mematikan pintasan global", async () => {
    render(<Harness items={make()} initial={false} hotkey={false} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("query direset saat dibuka ulang", async () => {
    render(<Harness items={make()} />);
    await userEvent.type(screen.getByRole("combobox"), "cari");
    await userEvent.keyboard("{Escape}");
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.getByRole("combobox")).toHaveValue("");
  });
});
