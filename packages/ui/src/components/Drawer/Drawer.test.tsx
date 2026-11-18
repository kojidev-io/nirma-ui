import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Drawer } from "./Drawer";

describe("Drawer", () => {
  it("tertutup tidak merender; terbuka merender dialog berlabel", () => {
    const { rerender } = render(<Drawer open={false} onClose={() => {}} title="Menu" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    rerender(<Drawer open onClose={() => {}} title="Menu" description="Navigasi" />);
    const dialog = screen.getByRole("dialog", { name: "Menu" });
    expect(dialog).toHaveAccessibleDescription("Navigasi");
  });

  it("menampilkan isi dan footer", () => {
    render(<Drawer open onClose={() => {}} footer={<span>Kaki</span>}>Isi</Drawer>);
    expect(screen.getByText("Isi")).toBeInTheDocument();
    expect(screen.getByText("Kaki")).toBeInTheDocument();
  });

  it("tombol tutup dan Esc memanggil onClose", async () => {
    const onClose = vi.fn();
    render(<Drawer open onClose={onClose} title="T" />);
    await userEvent.click(screen.getByRole("button", { name: "Tutup" }));
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("closeOnEsc=false dan closeOnOverlayClick=false diabaikan", async () => {
    const onClose = vi.fn();
    render(<Drawer open onClose={onClose} title="T" closeOnEsc={false} closeOnOverlayClick={false} />);
    await userEvent.keyboard("{Escape}");
    fireEvent.mouseDown(screen.getByRole("dialog").parentElement!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("klik overlay menutup, klik panel tidak", () => {
    const onClose = vi.fn();
    render(<Drawer open onClose={onClose} title="T" />);
    const dialog = screen.getByRole("dialog");
    fireEvent.mouseDown(dialog);
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.mouseDown(dialog.parentElement!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
