import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Alert } from "./Alert";

describe("Alert", () => {
  it("info dan success memakai role status", () => {
    const { rerender } = render(<Alert variant="info">x</Alert>);
    expect(screen.getByRole("status")).toBeInTheDocument();
    rerender(<Alert variant="success">x</Alert>);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("warning dan danger memakai role alert", () => {
    const { rerender } = render(<Alert variant="warning">x</Alert>);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    rerender(<Alert variant="danger">x</Alert>);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("menampilkan judul dan isi", () => {
    render(<Alert title="Gagal">Coba lagi</Alert>);
    expect(screen.getByText("Gagal")).toBeInTheDocument();
    expect(screen.getByText("Coba lagi")).toBeInTheDocument();
  });

  it("icon=false menyembunyikan ikon", () => {
    const { container, rerender } = render(<Alert>x</Alert>);
    expect(container.querySelector("svg")).toBeInTheDocument();
    rerender(<Alert icon={false}>x</Alert>);
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("onClose menampilkan tombol tutup yang memanggil handler", async () => {
    const onClose = vi.fn();
    render(<Alert onClose={onClose}>x</Alert>);
    await userEvent.click(screen.getByRole("button", { name: "Tutup" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("tanpa onClose tidak ada tombol", () => {
    render(<Alert>x</Alert>);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
