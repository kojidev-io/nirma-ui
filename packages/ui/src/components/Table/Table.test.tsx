import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Table, createColumnHelper } from "./Table";

interface Person {
  id: string;
  name: string;
  age: number;
}

const data: Person[] = [
  { id: "1", name: "Citra", age: 30 },
  { id: "2", name: "Ayu", age: 25 },
  { id: "3", name: "Budi", age: 35 },
];

const h = createColumnHelper<Person>();
const columns = [
  h.accessor("name", { header: "Nama" }),
  h.accessor("age", { header: "Umur" }),
  h.display({ id: "aksi", header: "Aksi", cell: () => "x" }),
];

/** Isi kolom pertama (nama) tiap baris data, berurutan. */
const names = () =>
  screen
    .getAllByRole("row")
    .slice(1)
    .map((r) => within(r).queryAllByRole("cell")[0]?.textContent);

describe("Table", () => {
  it("merender header dan baris", () => {
    render(<Table data={data} columns={columns} />);
    expect(screen.getAllByRole("columnheader").map((c) => c.textContent)).toEqual(["Nama", "Umur", "Aksi"]);
    expect(names()).toEqual(["Citra", "Ayu", "Budi"]);
  });

  it("caption dirender", () => {
    render(<Table data={data} columns={columns} caption="Daftar orang" />);
    expect(screen.getByRole("table", { name: "Daftar orang" })).toBeInTheDocument();
  });

  it("emptyMessage saat data kosong; mencakup seluruh kolom", () => {
    render(<Table data={[]} columns={columns} emptyMessage="Kosong nih" />);
    const cell = screen.getByText("Kosong nih");
    expect(cell).toHaveAttribute("colspan", "3");
  });

  it("isLoading menampilkan 5 baris skeleton dan menyembunyikan data", () => {
    render(<Table data={data} columns={columns} isLoading />);
    expect(screen.queryByText("Citra")).not.toBeInTheDocument();
    expect(screen.getAllByRole("row")).toHaveLength(1 + 5);
  });

  describe("sorting", () => {
    it("klik header mengurutkan naik, lalu turun, lalu tanpa urutan", async () => {
      render(<Table data={data} columns={columns} />);
      const th = screen.getByRole("columnheader", { name: "Nama" });
      expect(th).toHaveAttribute("aria-sort", "none");
      await userEvent.click(within(th).getByRole("button"));
      expect(names()).toEqual(["Ayu", "Budi", "Citra"]);
      expect(th).toHaveAttribute("aria-sort", "ascending");
      await userEvent.click(within(th).getByRole("button"));
      expect(names()).toEqual(["Citra", "Budi", "Ayu"]);
      expect(th).toHaveAttribute("aria-sort", "descending");
      await userEvent.click(within(th).getByRole("button"));
      expect(names()).toEqual(["Citra", "Ayu", "Budi"]);
    });

    it("mengurutkan angka secara numerik (TanStack: kolom angka menurun lebih dulu)", async () => {
      render(<Table data={data} columns={columns} />);
      const btn = () => within(screen.getByRole("columnheader", { name: "Umur" })).getByRole("button");
      await userEvent.click(btn());
      expect(names()).toEqual(["Budi", "Citra", "Ayu"]);
      await userEvent.click(btn());
      expect(names()).toEqual(["Ayu", "Citra", "Budi"]);
    });

    it("enableSorting=false menghilangkan tombol urut", () => {
      render(<Table data={data} columns={columns} enableSorting={false} />);
      expect(screen.queryByRole("button", { name: /Nama/ })).not.toBeInTheDocument();
    });

    it("kolom dengan enableSorting:false tidak bisa diurutkan", () => {
      const cols = [h.accessor("name", { header: "Nama", enableSorting: false }), h.accessor("age", { header: "Umur" })];
      render(<Table data={data} columns={cols} />);
      expect(within(screen.getByRole("columnheader", { name: "Nama" })).queryByRole("button")).not.toBeInTheDocument();
      expect(within(screen.getByRole("columnheader", { name: "Umur" })).getByRole("button")).toBeInTheDocument();
    });
  });

  describe("pencarian", () => {
    it("memfilter baris dan menampilkan emptyMessage bila tidak ada hasil", async () => {
      render(<Table data={data} columns={columns} searchable emptyMessage="Nihil" />);
      await userEvent.type(screen.getByRole("searchbox", { name: "Cari di tabel" }), "bu");
      expect(names()).toEqual(["Budi"]);
      await userEvent.type(screen.getByRole("searchbox"), "zzz");
      expect(screen.getByText("Nihil")).toBeInTheDocument();
    });

    it("tombol hapus mengembalikan semua baris", async () => {
      render(<Table data={data} columns={columns} searchable />);
      await userEvent.type(screen.getByRole("searchbox"), "ayu");
      expect(names()).toEqual(["Ayu"]);
      await userEvent.click(screen.getByRole("button", { name: "Hapus isi" }));
      expect(names()).toEqual(["Citra", "Ayu", "Budi"]);
    });

    it("kotak pencarian tidak ada bila searchable=false", () => {
      render(<Table data={data} columns={columns} />);
      expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    });
  });

  describe("pemilihan baris", () => {
    it("menambah kolom checkbox dan melaporkan baris terpilih", async () => {
      const onSelectionChange = vi.fn();
      render(<Table data={data} columns={columns} selectable onSelectionChange={onSelectionChange} getRowId={(r) => r.id} />);
      const boxes = screen.getAllByRole("checkbox", { name: "Pilih baris" });
      expect(boxes).toHaveLength(3);
      await userEvent.click(boxes[1]);
      expect(onSelectionChange).toHaveBeenLastCalledWith([data[1]]);
      expect(screen.getByText("1 baris dipilih")).toBeInTheDocument();
    });

    it("pilih semua dan batalkan semua", async () => {
      const onSelectionChange = vi.fn();
      render(<Table data={data} columns={columns} selectable onSelectionChange={onSelectionChange} />);
      const all = screen.getByRole("checkbox", { name: "Pilih semua baris" });
      await userEvent.click(all);
      expect(onSelectionChange).toHaveBeenLastCalledWith(data);
      expect(screen.getByText("3 baris dipilih")).toBeInTheDocument();
      await userEvent.click(all);
      expect(onSelectionChange).toHaveBeenLastCalledWith([]);
      expect(screen.queryByText(/baris dipilih/)).not.toBeInTheDocument();
    });

    it("sebagian terpilih membuat checkbox header indeterminate", async () => {
      render(<Table data={data} columns={columns} selectable />);
      await userEvent.click(screen.getAllByRole("checkbox", { name: "Pilih baris" })[0]);
      const all = screen.getByRole("checkbox", { name: "Pilih semua baris" }) as HTMLInputElement;
      expect(all.indeterminate).toBe(true);
    });

    it("mengklik checkbox tidak memicu onRowClick", async () => {
      const onRowClick = vi.fn();
      render(<Table data={data} columns={columns} selectable onRowClick={onRowClick} />);
      await userEvent.click(screen.getAllByRole("checkbox", { name: "Pilih baris" })[0]);
      expect(onRowClick).not.toHaveBeenCalled();
    });

    it("kolom checkbox tidak ada bila selectable=false", () => {
      render(<Table data={data} columns={columns} />);
      expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    });
  });

  it("onRowClick menerima data baris", async () => {
    const onRowClick = vi.fn();
    render(<Table data={data} columns={columns} onRowClick={onRowClick} />);
    await userEvent.click(screen.getByText("Ayu"));
    expect(onRowClick).toHaveBeenCalledWith(data[1]);
  });

  describe("pagination", () => {
    const many: Person[] = Array.from({ length: 25 }, (_, i) => ({ id: String(i), name: `Orang ${String(i + 1).padStart(2, "0")}`, age: i }));

    it("membatasi baris per halaman dan menampilkan rentang", () => {
      render(<Table data={many} columns={columns} pagination pageSize={10} />);
      expect(screen.getAllByRole("row")).toHaveLength(1 + 10);
      expect(screen.getByText("1–10 dari 25")).toBeInTheDocument();
      expect(screen.getByText("1 / 3")).toBeInTheDocument();
    });

    it("Berikutnya/Sebelumnya berpindah halaman dan dinonaktifkan di ujung", async () => {
      render(<Table data={many} columns={columns} pagination pageSize={10} />);
      const prev = screen.getByRole("button", { name: "Sebelumnya" });
      const next = screen.getByRole("button", { name: "Berikutnya" });
      expect(prev).toBeDisabled();
      await userEvent.click(next);
      await userEvent.click(next);
      expect(screen.getByText("21–25 dari 25")).toBeInTheDocument();
      expect(screen.getAllByRole("row")).toHaveLength(1 + 5);
      expect(next).toBeDisabled();
      await userEvent.click(prev);
      expect(screen.getByText("11–20 dari 25")).toBeInTheDocument();
    });

    it("pageSizeOptions mengubah jumlah baris per halaman", async () => {
      render(<Table data={many} columns={columns} pagination pageSize={10} pageSizeOptions={[10, 20]} />);
      await userEvent.selectOptions(screen.getByRole("combobox", { name: "Baris per halaman" }), "20");
      expect(screen.getAllByRole("row")).toHaveLength(1 + 20);
      expect(screen.getByText("1–20 dari 25")).toBeInTheDocument();
    });

    it("pencarian mengembalikan ke halaman pertama dan memperbarui total", async () => {
      render(<Table data={many} columns={columns} pagination pageSize={10} searchable />);
      await userEvent.click(screen.getByRole("button", { name: "Berikutnya" }));
      await userEvent.type(screen.getByRole("searchbox"), "Orang 0");
      expect(screen.getByText("1–9 dari 9")).toBeInTheDocument();
    });

    it("tanpa data: 0–0 dari 0 dan 1 / 1", () => {
      render(<Table data={[]} columns={columns} pagination />);
      expect(screen.getByText("0–0 dari 0")).toBeInTheDocument();
      expect(screen.getByText("1 / 1")).toBeInTheDocument();
    });

    it("tanpa pagination semua baris tampil dan tidak ada kontrol halaman", () => {
      render(<Table data={many} columns={columns} />);
      expect(screen.getAllByRole("row")).toHaveLength(1 + 25);
      expect(screen.queryByRole("button", { name: "Berikutnya" })).not.toBeInTheDocument();
    });
  });

  describe("lanjutan", () => {
    it("renderSubRow: tombol expand menampilkan dan menyembunyikan konten baris", async () => {
      render(<Table data={data} columns={columns} getRowId={(r) => r.id} renderSubRow={(r) => <p>Detail {r.name}</p>} />);
      expect(screen.queryByText("Detail Citra")).not.toBeInTheDocument();
      const [first] = screen.getAllByRole("button", { name: "Buka detail baris" });
      await userEvent.click(first);
      expect(screen.getByText("Detail Citra")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Tutup detail baris" })).toHaveAttribute("aria-expanded", "true");
      await userEvent.click(screen.getByRole("button", { name: "Tutup detail baris" }));
      expect(screen.queryByText("Detail Citra")).not.toBeInTheDocument();
    });

    it("resizableColumns: pegangan bisa diatur dengan panah kanan/kiri", async () => {
      render(<Table data={data} columns={columns} resizableColumns />);
      const [handle] = screen.getAllByRole("separator", { name: "Ubah lebar kolom" });
      expect(handle).toHaveAttribute("aria-valuenow", "160");
      handle.focus();
      await userEvent.keyboard("{ArrowRight}");
      expect(handle).toHaveAttribute("aria-valuenow", "172");
      await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
      expect(handle).toHaveAttribute("aria-valuenow", "148");
    });

    it("stickyFirstColumn: sel kolom pertama bertanda sticky", () => {
      render(<Table data={data} columns={columns} stickyFirstColumn />);
      const firstCell = screen.getByText("Citra").closest("td")!;
      expect(firstCell.className).toMatch(/stickyCol/);
      expect(screen.getByText("30").closest("td")!.className).not.toMatch(/stickyCol/);
    });

    it("virtualize: hanya merender baris yang terlihat", () => {
      const many = Array.from({ length: 500 }, (_, i) => ({ id: String(i), name: `Orang ${i}`, age: i }));
      const { container } = render(<Table data={many} columns={columns} virtualize height={200} rowHeight={40} />);
      const rendered = container.querySelectorAll("tbody tr:not([aria-hidden])").length;
      expect(rendered).toBeGreaterThan(0);
      expect(rendered).toBeLessThan(30);
      expect(screen.getByText("Orang 0")).toBeInTheDocument();
      expect(screen.queryByText("Orang 400")).not.toBeInTheDocument();
    });

    it("virtualize: scroll menggeser jendela baris", () => {
      const many = Array.from({ length: 500 }, (_, i) => ({ id: String(i), name: `Orang ${i}`, age: i }));
      const { container } = render(<Table data={many} columns={columns} virtualize height={200} rowHeight={40} />);
      const scroller = container.querySelector("div[class*='scroll']") as HTMLElement;
      fireEvent.scroll(scroller, { target: { scrollTop: 4000 } });
      expect(screen.getByText("Orang 100")).toBeInTheDocument();
      expect(screen.queryByText("Orang 0")).not.toBeInTheDocument();
    });
  });
});
