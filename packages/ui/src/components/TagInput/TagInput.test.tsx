import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TagInput } from "./TagInput";

const input = () => screen.getByRole("textbox");

describe("TagInput", () => {
  it("Enter menambah tag dan mengosongkan input", async () => {
    const onValueChange = vi.fn();
    render(<TagInput onValueChange={onValueChange} />);
    await userEvent.type(input(), "react{Enter}");
    expect(onValueChange).toHaveBeenCalledWith(["react"]);
    expect(screen.getByText("react")).toBeInTheDocument();
    expect(input()).toHaveValue("");
  });

  it("koma menambah tag", async () => {
    const onValueChange = vi.fn();
    render(<TagInput onValueChange={onValueChange} />);
    await userEvent.type(input(), "vue,");
    expect(onValueChange).toHaveBeenCalledWith(["vue"]);
  });

  it("spasi di sekitar tag dipangkas dan tag kosong diabaikan", async () => {
    const onValueChange = vi.fn();
    render(<TagInput onValueChange={onValueChange} />);
    await userEvent.type(input(), "   {Enter}");
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.type(input(), "  abc  {Enter}");
    expect(onValueChange).toHaveBeenCalledWith(["abc"]);
  });

  it("duplikat ditolak (aria-invalid) kecuali allowDuplicates", async () => {
    const onValueChange = vi.fn();
    const { unmount } = render(<TagInput defaultValue={["a"]} onValueChange={onValueChange} />);
    await userEvent.type(input(), "a{Enter}");
    expect(onValueChange).not.toHaveBeenCalled();
    expect(input()).toHaveAttribute("aria-invalid", "true");
    unmount();
    render(<TagInput defaultValue={["a"]} allowDuplicates onValueChange={onValueChange} />);
    await userEvent.type(input(), "a{Enter}");
    expect(onValueChange).toHaveBeenCalledWith(["a", "a"]);
  });

  it("status ditolak hilang saat mengetik lagi", async () => {
    render(<TagInput defaultValue={["a"]} />);
    await userEvent.type(input(), "a{Enter}");
    expect(input()).toHaveAttribute("aria-invalid", "true");
    await userEvent.type(input(), "b");
    expect(input()).toHaveAttribute("aria-invalid", "false");
  });

  it("validate menolak tag", async () => {
    const onValueChange = vi.fn();
    render(<TagInput validate={(t) => t.length >= 3} onValueChange={onValueChange} />);
    await userEvent.type(input(), "ab{Enter}");
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.type(input(), "c{Enter}");
    expect(onValueChange).toHaveBeenCalledWith(["abc"]);
  });

  it("maxTags: input dinonaktifkan setelah tercapai dan penghitung tampil", async () => {
    render(<TagInput maxTags={2} defaultValue={["a"]} />);
    expect(screen.getByText("1/2 tag")).toBeInTheDocument();
    await userEvent.type(input(), "b{Enter}");
    expect(screen.getByText("2/2 tag")).toBeInTheDocument();
    expect(input()).toBeDisabled();
  });

  it("Backspace pada input kosong menghapus tag terakhir", async () => {
    const onValueChange = vi.fn();
    render(<TagInput defaultValue={["a", "b"]} onValueChange={onValueChange} />);
    input().focus();
    await userEvent.keyboard("{Backspace}");
    expect(onValueChange).toHaveBeenCalledWith(["a"]);
  });

  it("Backspace tidak menghapus tag saat input berisi teks", async () => {
    const onValueChange = vi.fn();
    render(<TagInput defaultValue={["a"]} onValueChange={onValueChange} />);
    await userEvent.type(input(), "x{Backspace}");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("tombol hapus per tag", async () => {
    const onValueChange = vi.fn();
    render(<TagInput defaultValue={["a", "b"]} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Hapus a" }));
    expect(onValueChange).toHaveBeenCalledWith(["b"]);
    expect(screen.queryByText("a")).not.toBeInTheDocument();
  });

  it("blur dengan teks tertinggal menambahkannya sebagai tag", async () => {
    const onValueChange = vi.fn();
    render(<TagInput onValueChange={onValueChange} />);
    await userEvent.type(input(), "baru");
    await userEvent.tab();
    expect(onValueChange).toHaveBeenCalledWith(["baru"]);
  });

  it("terkontrol: daftar mengikuti prop value", async () => {
    const onValueChange = vi.fn();
    render(<TagInput value={["x"]} onValueChange={onValueChange} />);
    await userEvent.type(input(), "y{Enter}");
    expect(onValueChange).toHaveBeenCalledWith(["x", "y"]);
    expect(screen.queryByText("y")).not.toBeInTheDocument();
  });

  it("disabled menonaktifkan input dan tombol hapus", () => {
    render(<TagInput defaultValue={["a"]} disabled />);
    expect(input()).toBeDisabled();
    expect(screen.getByRole("button", { name: "Hapus a" })).toBeDisabled();
  });

  it("placeholder hanya tampil saat belum ada tag", () => {
    const { unmount } = render(<TagInput placeholder="Tambah" />);
    expect(input()).toHaveAttribute("placeholder", "Tambah");
    unmount();
    render(<TagInput placeholder="Tambah" defaultValue={["a"]} />);
    expect(input()).not.toHaveAttribute("placeholder");
  });

  it("label terhubung ke input; name membuat input hidden per tag", () => {
    const { container } = render(<TagInput label="Skill" name="skill" defaultValue={["a", "b"]} />);
    expect(screen.getByLabelText("Skill")).toBe(input());
    const hidden = container.querySelectorAll('input[type="hidden"][name="skill"]');
    expect(Array.from(hidden).map((h) => (h as HTMLInputElement).value)).toEqual(["a", "b"]);
  });

  it("error menggantikan helperText", () => {
    render(<TagInput helperText="Bantuan" error="Salah" />);
    expect(screen.queryByText(/Bantuan/)).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Salah");
  });
});
