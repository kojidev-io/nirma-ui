import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FileUpload } from "./FileUpload";

const file = (name: string, type = "text/plain", size = 10) => {
  const f = new File(["x".repeat(size)], name, { type });
  return f;
};

const zone = () => screen.getByRole("button", { name: /Tarik berkas/ });
const drop = (files: File[]) => fireEvent.drop(zone(), { dataTransfer: { files } });
const hiddenInput = (c: HTMLElement) => c.querySelector<HTMLInputElement>('input[type="file"]')!;

describe("FileUpload", () => {
  it("menampilkan judul, deskripsi, dan label", () => {
    render(<FileUpload label="Lampiran" description="Maks 2 MB" />);
    expect(screen.getByText("Lampiran")).toBeInTheDocument();
    expect(screen.getByText("Maks 2 MB")).toBeInTheDocument();
  });

  it("memilih berkas lewat input menampilkannya dan memanggil onFilesChange", async () => {
    const onFilesChange = vi.fn();
    const { container } = render(<FileUpload onFilesChange={onFilesChange} />);
    const f = file("a.txt");
    await userEvent.upload(hiddenInput(container), f);
    expect(onFilesChange).toHaveBeenCalledWith([f]);
    expect(screen.getByText("a.txt")).toBeInTheDocument();
    expect(screen.getByText("10 B")).toBeInTheDocument();
  });

  it("drop berkas menambahkannya", () => {
    const onFilesChange = vi.fn();
    render(<FileUpload onFilesChange={onFilesChange} />);
    const f = file("drop.txt");
    drop([f]);
    expect(onFilesChange).toHaveBeenCalledWith([f]);
  });

  it("mode single: berkas baru menggantikan yang lama, hanya berkas pertama diambil", () => {
    const onFilesChange = vi.fn();
    render(<FileUpload onFilesChange={onFilesChange} />);
    drop([file("a.txt"), file("b.txt")]);
    expect(screen.getByText("a.txt")).toBeInTheDocument();
    expect(screen.queryByText("b.txt")).not.toBeInTheDocument();
    drop([file("c.txt")]);
    expect(screen.queryByText("a.txt")).not.toBeInTheDocument();
    expect(screen.getByText("c.txt")).toBeInTheDocument();
  });

  it("mode multiple: berkas ditambahkan", () => {
    render(<FileUpload multiple />);
    drop([file("a.txt")]);
    drop([file("b.txt")]);
    expect(screen.getByText("a.txt")).toBeInTheDocument();
    expect(screen.getByText("b.txt")).toBeInTheDocument();
  });

  it("menolak tipe yang tidak sesuai accept dan melaporkan alasannya", () => {
    const onReject = vi.fn();
    render(<FileUpload accept="image/*,.pdf" onReject={onReject} />);
    drop([file("a.txt", "text/plain")]);
    expect(onReject).toHaveBeenCalledWith([expect.objectContaining({ reason: "type" })]);
    expect(screen.getByRole("alert")).toHaveTextContent("a.txt: tipe tidak didukung");
  });

  it("accept mendukung wildcard, ekstensi, dan MIME persis", () => {
    const onFilesChange = vi.fn();
    render(<FileUpload multiple accept="image/*,.pdf,text/csv" onFilesChange={onFilesChange} />);
    drop([file("a.png", "image/png"), file("b.PDF", "application/pdf"), file("c.csv", "text/csv"), file("d.exe", "application/x-msdownload")]);
    const accepted = onFilesChange.mock.calls[0][0].map((f: File) => f.name);
    expect(accepted).toEqual(["a.png", "b.PDF", "c.csv"]);
  });

  it("menolak berkas melebihi maxSize", () => {
    const onReject = vi.fn();
    render(<FileUpload maxSize={100} onReject={onReject} />);
    drop([file("big.txt", "text/plain", 500)]);
    expect(onReject).toHaveBeenCalledWith([expect.objectContaining({ reason: "size" })]);
    expect(screen.getByRole("alert")).toHaveTextContent("melebihi 100 B");
  });

  it("menolak kelebihan maxFiles pada mode multiple", () => {
    const onReject = vi.fn();
    render(<FileUpload multiple maxFiles={2} onReject={onReject} />);
    drop([file("1.txt"), file("2.txt"), file("3.txt")]);
    expect(screen.getAllByRole("button", { name: /^Hapus / })).toHaveLength(2);
    expect(screen.getByRole("alert")).toHaveTextContent("3.txt: maksimum 2 berkas");
    expect(onReject).toHaveBeenCalledWith([expect.objectContaining({ reason: "count" })]);
  });

  it("tombol hapus membuang berkas dan membersihkan penolakan", async () => {
    const onFilesChange = vi.fn();
    render(<FileUpload multiple accept=".txt" onFilesChange={onFilesChange} />);
    drop([file("a.txt"), file("b.png", "image/png")]);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Hapus a.txt" }));
    expect(onFilesChange).toHaveBeenLastCalledWith([]);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("dragOver/dragLeave tidak error dan disabled mengabaikan drop", () => {
    const onFilesChange = vi.fn();
    render(<FileUpload disabled onFilesChange={onFilesChange} />);
    fireEvent.dragOver(zone());
    fireEvent.dragLeave(zone());
    drop([file("a.txt")]);
    expect(onFilesChange).not.toHaveBeenCalled();
    expect(zone()).toHaveAttribute("aria-disabled", "true");
  });

  it("zona dapat dioperasikan dengan keyboard (Enter/Spasi membuka dialog berkas)", async () => {
    const { container } = render(<FileUpload />);
    const click = vi.spyOn(hiddenInput(container), "click");
    zone().focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(click).toHaveBeenCalledTimes(2);
  });

  it("error eksternal ditampilkan", () => {
    render(<FileUpload error="Wajib diunggah" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Wajib diunggah");
  });

  it("format ukuran: KB dan MB", () => {
    render(<FileUpload multiple />);
    drop([file("kb.bin", "", 2048), file("mb.bin", "", 3 * 1024 * 1024)]);
    expect(screen.getByText("2.0 KB")).toBeInTheDocument();
    expect(screen.getByText("3.0 MB")).toBeInTheDocument();
  });
});
