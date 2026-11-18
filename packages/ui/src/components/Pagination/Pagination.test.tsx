import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Pagination } from "./Pagination";

/** Mengembalikan urutan slot sebagai teks: angka halaman dan "…" untuk elipsis. */
const slots = () =>
  Array.from(screen.getByRole("navigation").children)
    .filter((el) => !el.getAttribute("aria-label")?.startsWith("Halaman s") && !el.getAttribute("aria-label")?.startsWith("Halaman b"))
    .map((el) => el.textContent);

describe("Pagination", () => {
  it("total kecil menampilkan semua halaman tanpa elipsis", () => {
    render(<Pagination totalPages={5} />);
    expect(slots()).toEqual(["1", "2", "3", "4", "5"]);
  });

  it("di awal: elipsis hanya di akhir", () => {
    render(<Pagination totalPages={20} page={1} />);
    expect(slots()).toEqual(["1", "2", "3", "4", "5", "…", "20"]);
  });

  it("di tengah: elipsis di kedua sisi dengan tetangga", () => {
    render(<Pagination totalPages={20} page={10} />);
    expect(slots()).toEqual(["1", "…", "9", "10", "11", "…", "20"]);
  });

  it("di akhir: elipsis hanya di awal", () => {
    render(<Pagination totalPages={20} page={20} />);
    expect(slots()).toEqual(["1", "…", "16", "17", "18", "19", "20"]);
  });

  it("siblingCount memperlebar jendela", () => {
    render(<Pagination totalPages={30} page={15} siblingCount={2} />);
    expect(slots()).toEqual(["1", "…", "13", "14", "15", "16", "17", "…", "30"]);
  });

  it("halaman aktif memakai aria-current=page", () => {
    render(<Pagination totalPages={5} defaultPage={3} />);
    expect(screen.getByRole("button", { name: "Halaman 3" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Halaman 2" })).not.toHaveAttribute("aria-current");
  });

  it("klik nomor, berikutnya, dan sebelumnya memanggil onPageChange", async () => {
    const onPageChange = vi.fn();
    render(<Pagination totalPages={5} defaultPage={2} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Halaman 4" }));
    expect(onPageChange).toHaveBeenLastCalledWith(4);
    await userEvent.click(screen.getByRole("button", { name: "Halaman berikutnya" }));
    expect(onPageChange).toHaveBeenLastCalledWith(5);
    await userEvent.click(screen.getByRole("button", { name: "Halaman sebelumnya" }));
    expect(onPageChange).toHaveBeenLastCalledWith(4);
  });

  it("tombol sebelumnya/berikutnya dinonaktifkan di ujung", () => {
    const { rerender } = render(<Pagination totalPages={5} page={1} />);
    expect(screen.getByRole("button", { name: "Halaman sebelumnya" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Halaman berikutnya" })).toBeEnabled();
    rerender(<Pagination totalPages={5} page={5} />);
    expect(screen.getByRole("button", { name: "Halaman berikutnya" })).toBeDisabled();
  });

  it("klik halaman aktif tidak memicu onPageChange", async () => {
    const onPageChange = vi.fn();
    render(<Pagination totalPages={5} defaultPage={2} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Halaman 2" }));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("terkontrol: halaman mengikuti prop", async () => {
    const onPageChange = vi.fn();
    render(<Pagination totalPages={5} page={1} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Halaman 3" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
    expect(screen.getByRole("button", { name: "Halaman 1" })).toHaveAttribute("aria-current", "page");
  });

  it("page di luar rentang dijepit; totalPages < 1 dianggap 1", () => {
    const { rerender } = render(<Pagination totalPages={5} page={99} />);
    expect(screen.getByRole("button", { name: "Halaman 5" })).toHaveAttribute("aria-current", "page");
    rerender(<Pagination totalPages={0} page={1} />);
    expect(screen.getByRole("button", { name: "Halaman 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Halaman berikutnya" })).toBeDisabled();
  });

  it("disabled menonaktifkan semua tombol", () => {
    render(<Pagination totalPages={5} disabled />);
    screen.getAllByRole("button").forEach((b) => expect(b).toBeDisabled());
  });
});
