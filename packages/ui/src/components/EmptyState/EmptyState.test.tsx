import { render, screen } from "@testing-library/react";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("menampilkan judul sebagai heading, deskripsi, dan aksi", () => {
    render(<EmptyState title="Kosong" description="Belum ada data" action={<button>Buat</button>} />);
    expect(screen.getByRole("heading", { name: "Kosong" })).toBeInTheDocument();
    expect(screen.getByText("Belum ada data")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Buat" })).toBeInTheDocument();
  });

  it("icon=false menyembunyikan ikon bawaan", () => {
    const { container, rerender } = render(<EmptyState title="x" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
    rerender(<EmptyState title="x" icon={false} />);
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("ikon kustom menggantikan ikon bawaan", () => {
    render(<EmptyState title="x" icon={<i data-testid="ic" />} />);
    expect(screen.getByTestId("ic")).toBeInTheDocument();
  });

  it("children dirender", () => {
    render(<EmptyState title="x"><em>Tambahan</em></EmptyState>);
    expect(screen.getByText("Tambahan")).toBeInTheDocument();
  });
});
