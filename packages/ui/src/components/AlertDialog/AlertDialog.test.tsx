import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AlertDialog } from "./AlertDialog";

const setup = (over: Partial<React.ComponentProps<typeof AlertDialog>> = {}) => {
  const onCancel = vi.fn();
  const onConfirm = vi.fn();
  render(<AlertDialog open title="Hapus proyek?" description="Tidak bisa dibatalkan." onCancel={onCancel} onConfirm={onConfirm} {...over} />);
  return { onCancel, onConfirm };
};

describe("AlertDialog", () => {
  it("tidak merender apa pun saat tertutup", () => {
    setup({ open: false });
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("role alertdialog dengan label dan deskripsi; fokus awal di tombol batal", () => {
    setup();
    const dialog = screen.getByRole("alertdialog", { name: "Hapus proyek?" });
    expect(dialog).toHaveAccessibleDescription("Tidak bisa dibatalkan.");
    expect(screen.getByRole("button", { name: "Batal" })).toHaveFocus();
  });

  it("tombol konfirmasi dan batal memanggil handler masing-masing", async () => {
    const { onCancel, onConfirm } = setup();
    await userEvent.click(screen.getByRole("button", { name: "Konfirmasi" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole("button", { name: "Batal" }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("Esc membatalkan; klik overlay tidak menutup secara default", async () => {
    const { onCancel } = setup();
    await userEvent.click(screen.getByRole("alertdialog").parentElement!);
    expect(onCancel).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("closeOnOverlayClick membatalkan saat overlay diklik", async () => {
    const { onCancel } = setup({ closeOnOverlayClick: true });
    await userEvent.click(screen.getByRole("alertdialog").parentElement!);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("label kustom", () => {
    setup({ confirmLabel: "Ya, hapus", cancelLabel: "Jangan" });
    expect(screen.getByRole("button", { name: "Ya, hapus" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Jangan" })).toBeInTheDocument();
  });

  it("onConfirm async: tombol loading dan terkunci sampai selesai", async () => {
    let resolve!: () => void;
    const onConfirm = vi.fn(() => new Promise<void>((r) => (resolve = r)));
    const { onCancel } = setup({ onConfirm });
    await userEvent.click(screen.getByRole("button", { name: "Konfirmasi" }));
    expect(screen.getByRole("button", { name: "Batal" })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    expect(onCancel).not.toHaveBeenCalled();
    resolve();
    await waitFor(() => expect(screen.getByRole("button", { name: "Batal" })).toBeEnabled());
  });
});
