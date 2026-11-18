import React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import styles from "./Table.module.css";
import { Checkbox } from "../Checkbox";
import { Input } from "../Input";
import { Button } from "../Button";
import { Select } from "../Select";

// Re-export helper TanStack agar pengguna tidak perlu mengimpor dari dua paket.
export { createColumnHelper } from "@tanstack/react-table";
export type { ColumnDef, SortingState, RowSelectionState } from "@tanstack/react-table";

export interface TableProps<TData> {
  /** Data baris */
  data: TData[];
  /** Definisi kolom (ColumnDef dari TanStack Table) */
  columns: ColumnDef<TData, any>[];
  /** Aktifkan pengurutan lewat klik header. Bisa dimatikan per kolom dengan `enableSorting: false` */
  enableSorting?: boolean;
  /** Tampilkan kolom checkbox untuk memilih baris */
  selectable?: boolean;
  /** Dipanggil dengan data baris terpilih setiap pilihan berubah */
  onSelectionChange?: (rows: TData[]) => void;
  /** Tampilkan kotak pencarian global */
  searchable?: boolean;
  /** Placeholder kotak pencarian */
  searchPlaceholder?: string;
  /** Aktifkan pagination */
  pagination?: boolean;
  /** Jumlah baris per halaman */
  pageSize?: number;
  /** Pilihan jumlah baris per halaman; kosongkan untuk menyembunyikan pemilih */
  pageSizeOptions?: number[];
  /** Ukuran kepadatan baris */
  size?: "sm" | "md" | "lg";
  /** Warna selang-seling pada baris */
  striped?: boolean;
  /** Efek hover pada baris */
  hoverable?: boolean;
  /** Garis pemisah antar kolom */
  bordered?: boolean;
  /** Header menempel saat tabel di-scroll (tinggi diatur lewat CSS var --table-max-height) */
  stickyHeader?: boolean;
  /** Tampilkan skeleton saat data dimuat */
  isLoading?: boolean;
  /** Konten saat tidak ada data */
  emptyMessage?: React.ReactNode;
  /** Judul / keterangan tabel (juga dibaca screen reader) */
  caption?: React.ReactNode;
  /** Kunci unik tiap baris; default memakai indeks */
  getRowId?: (row: TData, index: number) => string;
  /** Dipanggil saat baris diklik */
  onRowClick?: (row: TData) => void;
  /** Class tambahan untuk elemen root */
  className?: string;
}

const SortIcon = ({ dir }: { dir: false | "asc" | "desc" }) => (
  <span className={`${styles.sortIcon} ${dir ? styles.sortIconActive : ""}`} aria-hidden="true">
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: dir === "desc" ? 0.3 : 1 }}>
      <polyline points="18 15 12 9 6 15" />
    </svg>
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: -3, opacity: dir === "asc" ? 0.3 : 1 }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </span>
);

export function Table<TData>({
  data,
  columns: columnsProp,
  enableSorting = true,
  selectable = false,
  onSelectionChange,
  searchable = false,
  searchPlaceholder = "Cari...",
  pagination = false,
  pageSize = 10,
  pageSizeOptions,
  size = "md",
  striped = false,
  hoverable = true,
  bordered = false,
  stickyHeader = false,
  isLoading = false,
  emptyMessage = "Tidak ada data.",
  caption,
  getRowId,
  onRowClick,
  className,
}: TableProps<TData>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  const columns = React.useMemo<ColumnDef<TData, any>[]>(() => {
    if (!selectable) return columnsProp;
    const selectColumn: ColumnDef<TData, any> = {
      id: "__select",
      enableSorting: false,
      header: ({ table }) => (
        <Checkbox
          size="sm"
          aria-label="Pilih semua baris"
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={table.getIsSomePageRowsSelected()}
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(v)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          size="sm"
          aria-label="Pilih baris"
          checked={row.getIsSelected()}
          disabled={!row.getCanSelect()}
          onClick={(e) => e.stopPropagation()}
          onCheckedChange={(v) => row.toggleSelected(v)}
        />
      ),
    };
    return [selectColumn, ...columnsProp];
  }, [columnsProp, selectable]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter, rowSelection },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    enableSorting,
    enableRowSelection: selectable,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    ...(pagination ? { getPaginationRowModel: getPaginationRowModel() } : {}),
    initialState: { pagination: { pageIndex: 0, pageSize } },
  });

  // Sinkronkan pageSize bila prop berubah.
  React.useEffect(() => {
    if (pagination) table.setPageSize(pageSize);
  }, [pagination, pageSize, table]);

  const onSelectionChangeRef = React.useRef(onSelectionChange);
  onSelectionChangeRef.current = onSelectionChange;
  React.useEffect(() => {
    onSelectionChangeRef.current?.(table.getSelectedRowModel().flatRows.map((r) => r.original));
  }, [rowSelection, table]);

  const rows = table.getRowModel().rows;
  const visibleColumns = table.getVisibleLeafColumns().length;
  const selectedCount = Object.keys(rowSelection).length;
  const totalFiltered = table.getFilteredRowModel().rows.length;
  const { pageIndex, pageSize: currentPageSize } = table.getState().pagination;
  const from = totalFiltered === 0 ? 0 : pageIndex * currentPageSize + 1;
  const to = Math.min(totalFiltered, (pageIndex + 1) * currentPageSize);

  const rootClasses = [
    styles.root,
    styles[size],
    hoverable && styles.hoverable,
    striped && styles.striped,
    bordered && styles.bordered,
    stickyHeader && styles.stickyHeader,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClasses}>
      {(searchable || (selectable && selectedCount > 0)) && (
        <div className={styles.toolbar}>
          {searchable ? (
            <div className={styles.searchSlot}>
              <Input
                size="sm"
                type="search"
                aria-label="Cari di tabel"
                placeholder={searchPlaceholder}
                value={globalFilter}
                onValueChange={(v) => {
                  setGlobalFilter(v);
                  table.setPageIndex(0);
                }}
                isClearable
                onClear={() => setGlobalFilter("")}
              />
            </div>
          ) : (
            <span />
          )}
          {selectable && selectedCount > 0 && (
            <span className={styles.selectionInfo}>{selectedCount} baris dipilih</span>
          )}
        </div>
      )}

      <div className={styles.scroll}>
        <table className={styles.table}>
          {caption && <caption className={styles.caption}>{caption}</caption>}
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const dir = header.column.getIsSorted();
                  const content = header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext());
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      className={`${styles.th} ${header.column.id === "__select" ? styles.selectCell : ""}`}
                      aria-sort={dir === "asc" ? "ascending" : dir === "desc" ? "descending" : canSort ? "none" : undefined}
                    >
                      {canSort && !header.isPlaceholder ? (
                        <button type="button" className={styles.sortBtn} onClick={header.column.getToggleSortingHandler()}>
                          {content}
                          <SortIcon dir={dir} />
                        </button>
                      ) : (
                        content
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className={styles.row}>
                  {Array.from({ length: visibleColumns }).map((__, j) => (
                    <td key={j} className={styles.td}>
                      <span className={styles.skeleton} style={{ width: `${55 + ((i + j) % 4) * 10}%` }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td className={`${styles.td} ${styles.empty}`} colSpan={visibleColumns}>
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className={[
                    styles.row,
                    row.getIsSelected() && styles.rowSelected,
                    onRowClick && styles.clickable,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-selected={selectable ? row.getIsSelected() : undefined}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className={`${styles.td} ${cell.column.id === "__select" ? styles.selectCell : ""}`}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className={styles.pagination}>
          <span>
            {from}–{to} dari {totalFiltered}
          </span>
          <div className={styles.pageControls}>
            {pageSizeOptions && pageSizeOptions.length > 0 && (
              <div className={styles.pageSizeSlot}>
                <span>Baris</span>
                <Select
                  size="sm"
                  aria-label="Baris per halaman"
                  value={String(currentPageSize)}
                  onValueChange={(v) => table.setPageSize(Number(v))}
                  options={pageSizeOptions.map((n) => ({ label: String(n), value: String(n) }))}
                />
              </div>
            )}
            <Button variant="outline" size="sm" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>
              Sebelumnya
            </Button>
            <span className={styles.pageIndicator}>
              {Math.min(pageIndex + 1, Math.max(table.getPageCount(), 1))} / {Math.max(table.getPageCount(), 1)}
            </span>
            <Button variant="outline" size="sm" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
              Berikutnya
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

Table.displayName = "Table";
export default Table;
