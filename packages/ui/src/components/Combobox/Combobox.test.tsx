import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Combobox } from "./Combobox";

const options = [
  { label: "Jakarta", value: "jkt" },
  { label: "Bandung", value: "bdg", disabled: true },
  { label: "Surabaya", value: "sby" },
  { label: "Denpasar", value: "dps" },
];

const input = () => screen.getByRole("combobox");
const opts = () => screen.getAllByRole("option").map((o) => o.textContent);

describe("Combobox", () => {
  it("tertutup di awal; fokus/klik membuka daftar", async () => {
    render(<Combobox options={options} />);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(input()).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(input());
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(input()).toHaveAttribute("aria-expanded", "true");
    expect(opts()).toEqual(["Jakarta", "Bandung", "Surabaya", "Denpasar"]);
  });

  it("mengetik memfilter opsi tanpa membedakan huruf besar", async () => {
    render(<Combobox options={options} />);
    await userEvent.type(input(), "SUR");
    expect(opts()).toEqual(["Surabaya"]);
  });

  it("menampilkan pesan kosong saat tidak ada yang cocok", async () => {
    render(<Combobox options={options} emptyMessage="Tidak ketemu" />);
    await userEvent.type(input(), "zzz");
    expect(screen.getByText("Tidak ketemu")).toBeInTheDocument();
    expect(screen.queryByRole("option")).not.toBeInTheDocument();
  });

  it("filter kustom dipakai", async () => {
    render(<Combobox options={options} filter={(o, q) => o.value === q} />);
    await userEvent.type(input(), "dps");
    expect(opts()).toEqual(["Denpasar"]);
  });

  it("klik opsi memilihnya, menutup daftar, dan menampilkan labelnya", async () => {
    const onValueChange = vi.fn();
    render(<Combobox options={options} onValueChange={onValueChange} />);
    await userEvent.click(input());
    await userEvent.click(screen.getByRole("option", { name: "Surabaya" }));
    expect(onValueChange).toHaveBeenCalledWith("sby");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(input()).toHaveValue("Surabaya");
  });

  it("opsi disabled tidak bisa dipilih", async () => {
    const onValueChange = vi.fn();
    render(<Combobox options={options} onValueChange={onValueChange} />);
    await userEvent.click(input());
    await userEvent.click(screen.getByRole("option", { name: "Bandung" }));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("keyboard: ArrowDown melewati opsi disabled; Enter memilih", async () => {
    const onValueChange = vi.fn();
    render(<Combobox options={options} onValueChange={onValueChange} />);
    await userEvent.click(input());
    await userEvent.keyboard("{ArrowDown}");
    expect(input()).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "Surabaya" }).id);
    await userEvent.keyboard("{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("sby");
  });

  it("ArrowUp berputar ke opsi terakhir; Home dan End", async () => {
    const onValueChange = vi.fn();
    render(<Combobox options={options} onValueChange={onValueChange} />);
    await userEvent.click(input());
    await userEvent.keyboard("{ArrowUp}{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith("dps");
    await userEvent.click(input());
    await userEvent.keyboard("{Home}{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith("jkt");
  });

  it("ArrowDown pada daftar tertutup membuka daftar", async () => {
    render(<Combobox options={options} />);
    input().focus();
    await userEvent.keyboard("{Escape}");
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("Esc menutup dan mereset query", async () => {
    render(<Combobox options={options} />);
    await userEvent.type(input(), "jak");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(input()).toHaveValue("");
  });

  it("klik di luar menutup daftar", async () => {
    render(<div><Combobox options={options} /><p>luar</p></div>);
    await userEvent.click(input());
    await userEvent.click(screen.getByText("luar"));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("defaultValue menampilkan label terpilih dan menandai aria-selected", async () => {
    render(<Combobox options={options} defaultValue="sby" />);
    expect(input()).toHaveValue("Surabaya");
    await userEvent.click(input());
    expect(screen.getByRole("option", { name: "Surabaya" })).toHaveAttribute("aria-selected", "true");
  });

  it("terkontrol: tampilan mengikuti prop value", async () => {
    const onValueChange = vi.fn();
    render(<Combobox options={options} value="jkt" onValueChange={onValueChange} />);
    await userEvent.click(input());
    await userEvent.click(screen.getByRole("option", { name: "Denpasar" }));
    expect(onValueChange).toHaveBeenCalledWith("dps");
    expect(input()).toHaveValue("Jakarta");
  });

  it("tombol hapus mengosongkan pilihan; isClearable=false menyembunyikannya", async () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<Combobox options={options} defaultValue="jkt" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Hapus pilihan" }));
    expect(onValueChange).toHaveBeenCalledWith("");
    expect(input()).toHaveValue("");
    rerender(<Combobox options={options} defaultValue="jkt" isClearable={false} />);
    expect(screen.queryByRole("button", { name: "Hapus pilihan" })).not.toBeInTheDocument();
  });

  it("label terhubung ke input dan tanda wajib tampil", () => {
    render(<Combobox options={options} label="Kota" required />);
    expect(screen.getByLabelText(/Kota/)).toBe(input());
    expect(input()).toHaveAttribute("aria-required", "true");
  });

  it("error menggantikan helperText dan menandai aria-invalid", () => {
    render(<Combobox options={options} helperText="Bantuan" error="Wajib" />);
    expect(screen.queryByText("Bantuan")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Wajib");
    expect(input()).toHaveAttribute("aria-invalid", "true");
  });

  it("disabled tidak membuka daftar", async () => {
    render(<Combobox options={options} disabled />);
    await userEvent.click(input());
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("name membuat input hidden berisi nilai", () => {
    const { container } = render(<Combobox options={options} defaultValue="dps" name="kota" />);
    expect(container.querySelector('input[type="hidden"][name="kota"]')).toHaveValue("dps");
  });

  describe("multiple", () => {
    it("memilih beberapa opsi, daftar tetap terbuka, tampil sebagai chip", async () => {
      const onValuesChange = vi.fn();
      render(<Combobox multiple options={options} onValuesChange={onValuesChange} />);
      await userEvent.click(input());
      await userEvent.click(screen.getByRole("option", { name: "Jakarta" }));
      await userEvent.click(screen.getByRole("option", { name: "Surabaya" }));
      expect(onValuesChange).toHaveBeenLastCalledWith(["jkt", "sby"]);
      expect(screen.getByRole("listbox")).toBeInTheDocument();
      expect(screen.getByRole("listbox")).toHaveAttribute("aria-multiselectable", "true");
      expect(screen.getByRole("button", { name: "Hapus Jakarta" })).toBeInTheDocument();
    });

    it("klik opsi terpilih membatalkan; tombol chip dan Backspace menghapus", async () => {
      render(<Combobox multiple options={options} defaultValues={["jkt", "sby", "dps"]} />);
      await userEvent.click(screen.getByRole("button", { name: "Hapus Jakarta" }));
      expect(screen.queryByRole("button", { name: "Hapus Jakarta" })).not.toBeInTheDocument();
      await userEvent.click(input());
      await userEvent.keyboard("{Backspace}");
      expect(screen.queryByRole("button", { name: "Hapus Denpasar" })).not.toBeInTheDocument();
      await userEvent.click(screen.getByRole("option", { name: "Surabaya" }));
      expect(screen.queryByRole("button", { name: "Hapus Surabaya" })).not.toBeInTheDocument();
    });

    it("maxSelected menonaktifkan opsi lain", async () => {
      render(<Combobox multiple maxSelected={1} options={options} defaultValues={["jkt"]} />);
      await userEvent.click(input());
      expect(screen.getByRole("option", { name: "Surabaya" })).toHaveAttribute("aria-disabled", "true");
    });

    it("name membuat satu input hidden per nilai", () => {
      const { container } = render(<Combobox multiple options={options} defaultValues={["jkt", "dps"]} name="kota" />);
      expect(container.querySelectorAll('input[type="hidden"][name="kota"]')).toHaveLength(2);
    });
  });

  it("searchable={false}: input readonly, mengetik tidak memfilter, tetap bisa memilih", async () => {
    render(<Combobox searchable={false} options={options} />);
    expect(input()).toHaveAttribute("readonly");
    await userEvent.click(input());
    await userEvent.keyboard("sur");
    expect(opts()).toHaveLength(4);
    await userEvent.click(screen.getByRole("option", { name: "Denpasar" }));
    expect(input()).toHaveValue("Denpasar");
  });
});
