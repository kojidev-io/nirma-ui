import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DropdownMenu, type DropdownMenuItem } from "./DropdownMenu";

const make = (over: Partial<Record<string, () => void>> = {}): DropdownMenuItem[] => [
  { label: "Edit", onSelect: over.edit },
  { label: "Salin", onSelect: over.copy, disabled: true },
  { separator: true },
  { label: "Hapus", onSelect: over.del, danger: true },
];

const setup = (items = make()) => {
  render(<DropdownMenu items={items}><button>Menu</button></DropdownMenu>);
  return screen.getByRole("button", { name: "Menu" });
};

describe("DropdownMenu", () => {
  it("tertutup di awal; klik pemicu membuka menu dan memfokuskan item pertama", async () => {
    const trigger = setup();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    await userEvent.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
  });

  it("menampilkan separator dan menandai item disabled", async () => {
    await userEvent.click(setup());
    expect(screen.getByRole("separator")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Salin" })).toBeDisabled();
  });

  it("memilih item memanggil onSelect, menutup menu, dan mengembalikan fokus", async () => {
    const edit = vi.fn();
    const trigger = setup(make({ edit }));
    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    expect(edit).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("item disabled tidak bisa dipilih", async () => {
    const copy = vi.fn();
    await userEvent.click(setup(make({ copy })));
    await userEvent.click(screen.getByRole("menuitem", { name: "Salin" }));
    expect(copy).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("ArrowDown/ArrowUp berputar dan melewati item disabled", async () => {
    await userEvent.click(setup());
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Hapus" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    expect(screen.getByRole("menuitem", { name: "Hapus" })).toHaveFocus();
  });

  it("Home dan End", async () => {
    await userEvent.click(setup());
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("menuitem", { name: "Hapus" })).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
  });

  it("Esc menutup dan mengembalikan fokus ke pemicu", async () => {
    const trigger = setup();
    await userEvent.click(trigger);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("ArrowDown pada pemicu yang tertutup membuka menu", async () => {
    const trigger = setup();
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("klik di luar menutup menu", async () => {
    render(<div><DropdownMenu items={make()}><button>Menu</button></DropdownMenu><p>luar</p></div>);
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    await userEvent.click(screen.getByText("luar"));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("Tab menutup menu", async () => {
    await userEvent.click(setup());
    await userEvent.tab();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  describe("submenu", () => {
    const nested = (onPick = vi.fn()): DropdownMenuItem[] => [
      { label: "Baru", onSelect: onPick },
      { label: "Bagikan", children: [{ label: "Email", onSelect: onPick }, { label: "Tautan", children: [{ label: "Salin tautan", onSelect: onPick }] }] },
    ];

    it("hover membuka submenu, memilih item anak memanggil onSelect dan menutup semua", async () => {
      const onPick = vi.fn();
      const trigger = setup(nested(onPick));
      await userEvent.click(trigger);
      const parent = screen.getByRole("menuitem", { name: /Bagikan/ });
      expect(parent).toHaveAttribute("aria-haspopup", "menu");
      expect(parent).toHaveAttribute("aria-expanded", "false");
      await userEvent.hover(parent);
      expect(parent).toHaveAttribute("aria-expanded", "true");
      await userEvent.click(screen.getByRole("menuitem", { name: "Email" }));
      expect(onPick).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });

    it("keyboard: ArrowRight membuka dan fokus ke item pertama; ArrowLeft/Escape menutup submenu saja", async () => {
      const trigger = setup(nested());
      await userEvent.click(trigger);
      screen.getByRole("menuitem", { name: /Bagikan/ }).focus();
      await userEvent.keyboard("{ArrowRight}");
      expect(screen.getByRole("menuitem", { name: "Email" })).toHaveFocus();
      await userEvent.keyboard("{ArrowDown}");
      await userEvent.keyboard("{ArrowRight}");
      expect(screen.getByRole("menuitem", { name: "Salin tautan" })).toHaveFocus();
      await userEvent.keyboard("{Escape}");
      expect(screen.queryByRole("menuitem", { name: "Salin tautan" })).not.toBeInTheDocument();
      expect(screen.getByRole("menuitem", { name: /Tautan/ })).toHaveFocus();
      await userEvent.keyboard("{ArrowLeft}");
      expect(screen.queryByRole("menuitem", { name: "Email" })).not.toBeInTheDocument();
      expect(screen.getByRole("menuitem", { name: /Bagikan/ })).toHaveFocus();
      expect(screen.getAllByRole("menu")).toHaveLength(1);
    });
  });
});
