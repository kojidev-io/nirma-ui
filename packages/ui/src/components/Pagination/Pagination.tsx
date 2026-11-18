import React from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Pagination.module.css";
import { useMessages } from "../../i18n";

export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** Jumlah total halaman */
  totalPages: number;
  /** Halaman aktif, mulai dari 1 (terkontrol) */
  page?: number;
  /** Halaman aktif awal (tidak terkontrol) */
  defaultPage?: number;
  /** Dipanggil saat halaman berubah */
  onPageChange?: (page: number) => void;
  /** Jumlah halaman di kiri dan kanan halaman aktif */
  siblingCount?: number;
  /** Ukuran tombol */
  size?: "sm" | "md" | "lg";
  /** Nonaktifkan seluruh kontrol */
  disabled?: boolean;
}

type Slot = number | "ellipsis-start" | "ellipsis-end";

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

function getSlots(page: number, total: number, sibling: number): Slot[] {
  if (total <= sibling * 2 + 5) return range(1, total);
  const left = Math.max(page - sibling, 1);
  const right = Math.min(page + sibling, total);
  const showStart = left > 2;
  const showEnd = right < total - 1;
  const edge = 3 + 2 * sibling;
  if (!showStart && showEnd) return [...range(1, edge), "ellipsis-end", total];
  if (showStart && !showEnd) return [1, "ellipsis-start", ...range(total - edge + 1, total)];
  return [1, "ellipsis-start", ...range(left, right), "ellipsis-end", total];
}

export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    { totalPages, page: pageProp, defaultPage = 1, onPageChange, siblingCount = 1, size = "md", disabled = false, className, ...props },
    ref
  ) => {
    const msg = useMessages();
    const [page, setPage] = useControllable<number>(pageProp, defaultPage, onPageChange);
    const total = Math.max(1, totalPages);
    const current = Math.min(Math.max(page, 1), total);
    const go = (p: number) => {
      if (disabled || p < 1 || p > total || p === current) return;
      setPage(p);
    };

    return (
      <nav ref={ref} aria-label={msg.pagination} className={[styles.nav, styles[size], className].filter(Boolean).join(" ")} {...props}>
        <button type="button" className={styles.btn} disabled={disabled || current === 1} onClick={() => go(current - 1)} aria-label={msg.previousPage}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {getSlots(current, total, siblingCount).map((slot) =>
          typeof slot === "string" ? (
            <span key={slot} className={styles.ellipsis} aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={slot}
              type="button"
              className={`${styles.btn} ${slot === current ? styles.active : ""}`}
              disabled={disabled}
              aria-label={msg.pageN(slot)}
              aria-current={slot === current ? "page" : undefined}
              onClick={() => go(slot)}
            >
              {slot}
            </button>
          )
        )}

        <button type="button" className={styles.btn} disabled={disabled || current === total} onClick={() => go(current + 1)} aria-label={msg.nextPage}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </nav>
    );
  }
);

Pagination.displayName = "Pagination";
