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
import { useMessages } from "../../i18n";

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
  /** Lebar kolom bisa diubah dengan menyeret (atau panah kiri/kanan) pada pegangan di tepi header */
  resizableColumns?: boolean;
  /** Kolom pertama tetap terlihat saat tabel di-scroll horizontal */
  stickyFirstColumn?: boolean;
  /** Jika diisi, setiap baris punya tombol expand yang menampilkan konten ini di bawah baris. Tidak untuk dipakai bersama `virtualize` */
  renderSubRow?: (row: TData) => React.ReactNode;
  /** Render hanya baris yang terlihat (windowing) untuk data besar; tinggi baris dianggap tetap sebesar `rowHeight` */
  virtualize?: boolean;
  /** Tinggi tiap baris (px) pada mode `virtualize` */
  rowHeight?: number;
  /** Tinggi area scroll (px) pada mode `virtualize` */
  height?: number;
  /** Class tambahan untuk elemen root */
  className?: string;
}

const UTILITY_WIDTH = 44;
const isUtility = (id: string) => id === "__select" || id === "__expand";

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
  searchPlaceholder: searchPlaceholderProp,
  pagination = false,
  pageSize = 10,
  pageSizeOptions,
  size = "md",
  striped = false,
  hoverable = true,
  bordered = false,
  stickyHeader = false,
  isLoading = false,
  emptyMessage: emptyMessageProp,
  caption,
  getRowId,
  onRowClick,
  resizableColumns = false,
  stickyFirstColumn = false,
  renderSubRow,
  virtualize = false,
  rowHeight = 44,
  height = 400,
  className,
}: TableProps<TData>) {
  const msg = useMessages();
  const searchPlaceholder = searchPlaceholderProp ?? msg.searchPlaceholder;
  const emptyMessage = emptyMessageProp ?? msg.tableEmpty;
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
  const [scrollTop, setScrollTop] = React.useState(0);
  const hasExpander = Boolean(renderSubRow) && !virtualize;
  const utilityCount = (selectable ? 1 : 0) + (hasExpander ? 1 : 0);

  const columns = React.useMemo<ColumnDef<TData, any>[]>(() => {
    const lead: ColumnDef<TData, any>[] = [];
    if (hasExpander) {
      lead.push({
        id: "__expand",
        enableSorting: false,
        enableResizing: false,
        size: UTILITY_WIDTH,
        header: () => <span className={styles.srOnly}>{msg.expandRow}</span>,
        cell: ({ row }) => {
          const isOpen = Boolean(expanded[row.id]);
          return (
            <button
              type="button"
              className={`${styles.expander} ${isOpen ? styles.expanderOpen : ""}`}
              aria-expanded={isOpen}
              aria-label={isOpen ? msg.collapseRow : msg.expandRow}
              onClick={(e) => {
                e.stopPropagation();
                setExpanded((prev) => ({ ...prev, [row.id]: !prev[row.id] }));
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          );
        },
      });
    }
    if (!selectable) return lead.length ? [...lead, ...columnsProp] : columnsProp;
    const selectColumn: ColumnDef<TData, any> = {
      id: "__select",
      enableSorting: false,
      enableResizing: false,
      size: UTILITY_WIDTH,
      header: ({ table }) => (
        <Checkbox
          size="sm"
          aria-label={msg.selectAllRows}
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={table.getIsSomePageRowsSelected()}
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(v)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          size="sm"
          aria-label={msg.selectRow}
          checked={row.getIsSelected()}
          disabled={!row.getCanSelect()}
          onClick={(e) => e.stopPropagation()}
          onCheckedChange={(v) => row.toggleSelected(v)}
        />
      ),
    };
    return [...lead, selectColumn, ...columnsProp];
  }, [columnsProp, selectable, hasExpander, expanded, msg]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter, rowSelection },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    enableSorting,
    enableRowSelection: selectable,
    enableColumnResizing: resizableColumns,
    columnResizeMode: "onChange",
    ...(resizableColumns ? { defaultColumn: { size: 160, minSize: 60, maxSize: 800 } } : {}),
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

  const allRows = table.getRowModel().rows;
  const OVERSCAN = 6;
  const startIndex = virtualize ? Math.max(0, Math.floor(scrollTop / rowHeight) - OVERSCAN) : 0;
  const endIndex = virtualize ? Math.min(allRows.length, Math.ceil((scrollTop + height) / rowHeight) + OVERSCAN) : allRows.length;
  const rows = virtualize ? allRows.slice(startIndex, endIndex) : allRows;
  const padTop = virtualize ? startIndex * rowHeight : 0;
  const padBottom = virtualize ? (allRows.length - endIndex) * rowHeight : 0;

  /** Posisi sticky untuk kolom utilitas dan kolom data pertama. */
  const stickyStyle = (columnId: string, index: number): React.CSSProperties | undefined => {
    if (!stickyFirstColumn) return undefined;
    if (isUtility(columnId)) return { left: index * UTILITY_WIDTH };
    return index === utilityCount ? { left: utilityCount * UTILITY_WIDTH } : undefined;
  };
  const isSticky = (columnId: string, index: number) => stickyFirstColumn && (isUtility(columnId) || index === utilityCount);
  const isStickyEdge = (index: number) => stickyFirstColumn && index === utilityCount;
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
    (stickyHeader || virtualize) && styles.stickyHeader,
    resizableColumns && styles.resizable,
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
                aria-label={msg.searchInTable}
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
            <span className={styles.selectionInfo}>{msg.rowsSelected(selectedCount)}</span>
          )}
        </div>
      )}

      <div
        className={styles.scroll}
        style={virtualize ? { maxHeight: height } : undefined}
        onScroll={virtualize ? (e) => setScrollTop(e.currentTarget.scrollTop) : undefined}
      >
        <table className={styles.table} style={resizableColumns ? { width: table.getTotalSize(), tableLayout: "fixed" } : undefined}>
          {caption && <caption className={styles.caption}>{caption}</caption>}
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header, hi) => {
                  const canSort = header.column.getCanSort();
                  const dir = header.column.getIsSorted();
                  const content = header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext());
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      className={[
                        styles.th,
                        isUtility(header.column.id) && styles.selectCell,
                        isSticky(header.column.id, hi) && styles.stickyCol,
                        isStickyEdge(hi) && styles.stickyEdge,
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      style={{ ...(resizableColumns ? { width: header.getSize() } : null), ...stickyStyle(header.column.id, hi) }}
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
                      {resizableColumns && header.column.getCanResize() && !header.isPlaceholder && (
                        <span
                          role="separator"
                          aria-orientation="vertical"
                          aria-label={msg.resizeColumn}
                          aria-valuenow={Math.round(header.getSize())}
                          tabIndex={0}
                          className={`${styles.resizer} ${header.column.getIsResizing() ? styles.resizing : ""}`}
                          onMouseDown={header.getResizeHandler()}
                          onTouchStart={header.getResizeHandler()}
                          onDoubleClick={() => header.column.resetSize()}
                          onKeyDown={(e) => {
                            const delta = e.key === "ArrowRight" ? 12 : e.key === "ArrowLeft" ? -12 : 0;
                            if (!delta) return;
                            e.preventDefault();
                            const c = header.column;
                            table.setColumnSizing((old) => ({ ...old, [c.id]: Math.min(c.columnDef.maxSize ?? 800, Math.max(c.columnDef.minSize ?? 60, header.getSize() + delta)) }));
                          }}
                        />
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
              <>
                {padTop > 0 && (
                  <tr aria-hidden="true" style={{ height: padTop }}>
                    <td colSpan={visibleColumns} style={{ padding: 0, border: 0 }} />
                  </tr>
                )}
                {rows.map((row) => (
                  <React.Fragment key={row.id}>
                    <tr
                      className={[styles.row, row.getIsSelected() && styles.rowSelected, onRowClick && styles.clickable]
                        .filter(Boolean)
                        .join(" ")}
                      style={virtualize ? { height: rowHeight } : undefined}
                      aria-selected={selectable ? row.getIsSelected() : undefined}
                      onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                    >
                      {row.getVisibleCells().map((cell, ci) => (
                        <td
                          key={cell.id}
                          className={[
                            styles.td,
                            isUtility(cell.column.id) && styles.selectCell,
                            isSticky(cell.column.id, ci) && styles.stickyCol,
                            isStickyEdge(ci) && styles.stickyEdge,
                          ]
                            .filter(Boolean)
                            .join(" ")}
                          style={stickyStyle(cell.column.id, ci)}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                    {hasExpander && expanded[row.id] && (
                      <tr className={styles.subRow}>
                        <td className={styles.subCell} colSpan={visibleColumns}>
                          {renderSubRow!(row.original)}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
                {padBottom > 0 && (
                  <tr aria-hidden="true" style={{ height: padBottom }}>
                    <td colSpan={visibleColumns} style={{ padding: 0, border: 0 }} />
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className={styles.pagination}>
          <span>
            {from}–{to} {msg.of} {totalFiltered}
          </span>
          <div className={styles.pageControls}>
            {pageSizeOptions && pageSizeOptions.length > 0 && (
              <div className={styles.pageSizeSlot}>
                <span>{msg.rows}</span>
                <Select
                  size="sm"
                  aria-label={msg.rowsPerPage}
                  value={String(currentPageSize)}
                  onValueChange={(v) => table.setPageSize(Number(v))}
                  options={pageSizeOptions.map((n) => ({ label: String(n), value: String(n) }))}
                />
              </div>
            )}
            <Button variant="outline" size="sm" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>
              {msg.previous}
            </Button>
            <span className={styles.pageIndicator}>
              {Math.min(pageIndex + 1, Math.max(table.getPageCount(), 1))} / {Math.max(table.getPageCount(), 1)}
            </span>
            <Button variant="outline" size="sm" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
              {msg.next}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

Table.displayName = "Table";
export default Table;
