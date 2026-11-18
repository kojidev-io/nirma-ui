import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContextMenu } from "./ContextMenu";

const items = (onPick = vi.fn()) => [
  { label: "Buka", onSelect: onPick },
  { label: "Bagikan", children: [{ label: "Email", onSelect: onPick }] },
  { separator: true },
  { label: "Hapus", danger: true, onSelect: onPick },
];

const area = () => screen.getByText("Area");

describe("ContextMenu", () => {
  it("tertutup di awal; klik kanan membuka menu dan memfokus item pertama", () => {
    render(<ContextMenu items={items()}>Area</ContextMenu>);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    fireEvent.contextMenu(area(), { clientX: 40, clientY: 50 });
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Buka" })).toHaveFocus();
  });

  it("memilih item memanggil onSelect dan menutup menu", async () => {
    const onPick = vi.fn();
    render(<ContextMenu items={items(onPick)}>Area</ContextMenu>);
    fireEvent.contextMenu(area());
    await userEvent.click(screen.getByRole("menuitem", { name: "Hapus" }));
    expect(onPick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("Esc menutup menu dan mengembalikan fokus ke area", async () => {
    render(<ContextMenu items={items()} tabIndex={0}>Area</ContextMenu>);
    fireEvent.contextMenu(area());
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(area()).toHaveFocus();
  });

  it("klik di luar menutup menu", async () => {
    render(<div><ContextMenu items={items()}>Area</ContextMenu><button>luar</button></div>);
    fireEvent.contextMenu(area());
    await userEvent.click(screen.getByRole("button", { name: "luar" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("submenu bisa dibuka dengan panah kanan", async () => {
    render(<ContextMenu items={items()}>Area</ContextMenu>);
    fireEvent.contextMenu(area());
    screen.getByRole("menuitem", { name: /Bagikan/ }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("menuitem", { name: "Email" })).toHaveFocus();
  });

  it("Shift+F10 membuka menu lewat keyboard", () => {
    render(<ContextMenu items={items()} tabIndex={0}>Area</ContextMenu>);
    fireEvent.keyDown(area(), { key: "F10", shiftKey: true });
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("disabled: tidak membuka menu", () => {
    render(<ContextMenu items={items()} disabled>Area</ContextMenu>);
    fireEvent.contextMenu(area());
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
