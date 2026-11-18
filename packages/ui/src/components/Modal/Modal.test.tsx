import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { Modal } from "./Modal";

describe("Modal", () => {
  it("tidak merender apa pun saat tertutup", () => {
    render(<Modal open={false} onClose={() => {}} title="T" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("dialog modal berlabel judul dan berdeskripsi", () => {
    render(<Modal open onClose={() => {}} title="Judul" description="Penjelasan">isi</Modal>);
    const dialog = screen.getByRole("dialog", { name: "Judul" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription("Penjelasan");
  });

  it("dirender ke document.body lewat portal", () => {
    const { container } = render(<Modal open onClose={() => {}} title="T" />);
    expect(container).toBeEmptyDOMElement();
    expect(document.body).toContainElement(screen.getByRole("dialog"));
  });

  it("menampilkan footer", () => {
    render(<Modal open onClose={() => {}} footer={<button>Simpan</button>} />);
    expect(screen.getByRole("button", { name: "Simpan" })).toBeInTheDocument();
  });

  it("tombol tutup memanggil onClose dan bisa disembunyikan", async () => {
    const onClose = vi.fn();
    const { rerender } = render(<Modal open onClose={onClose} title="T" />);
    await userEvent.click(screen.getByRole("button", { name: "Tutup" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    rerender(<Modal open onClose={onClose} title="T" showCloseButton={false} />);
    expect(screen.queryByRole("button", { name: "Tutup" })).not.toBeInTheDocument();
  });

  it("Esc menutup, kecuali closeOnEsc=false", async () => {
    const onClose = vi.fn();
    const { rerender } = render(<Modal open onClose={onClose} title="T" />);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
    rerender(<Modal open onClose={onClose} title="T" closeOnEsc={false} />);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("klik overlay menutup, klik di dalam panel tidak", () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="T">isi</Modal>);
    const dialog = screen.getByRole("dialog");
    fireEvent.mouseDown(dialog);
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.mouseDown(dialog.parentElement!);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closeOnOverlayClick=false mengabaikan klik overlay", () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="T" closeOnOverlayClick={false} />);
    fireEvent.mouseDown(screen.getByRole("dialog").parentElement!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("mengunci scroll body saat terbuka dan memulihkannya saat tertutup", () => {
    const { rerender } = render(<Modal open onClose={() => {}} title="T" />);
    expect(document.body.style.overflow).toBe("hidden");
    rerender(<Modal open={false} onClose={() => {}} title="T" />);
    expect(document.body.style.overflow).not.toBe("hidden");
  });

  it("fokus masuk ke dialog dan kembali ke pemicu setelah ditutup", async () => {
    function Harness() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button onClick={() => setOpen(true)}>Buka</button>
          <Modal open={open} onClose={() => setOpen(false)} title="T">
            <input aria-label="isian" />
          </Modal>
        </>
      );
    }
    render(<Harness />);
    const trigger = screen.getByRole("button", { name: "Buka" });
    await userEvent.click(trigger);
    expect(screen.getByRole("dialog")).toContainElement(document.activeElement as HTMLElement);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("focus trap: Tab dari elemen terakhir kembali ke yang pertama", async () => {
    render(
      <Modal open onClose={() => {}} showCloseButton={false} title="T">
        <button>satu</button>
        <button>dua</button>
      </Modal>
    );
    screen.getByRole("button", { name: "dua" }).focus();
    await userEvent.tab();
    expect(screen.getByRole("button", { name: "satu" })).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(screen.getByRole("button", { name: "dua" })).toHaveFocus();
  });
});
