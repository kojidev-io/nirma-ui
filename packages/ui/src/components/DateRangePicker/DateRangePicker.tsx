import { useState, useRef, useEffect } from "react";
import styles from "./DateRangePicker.module.css";
import { Calendar, formatDateStr, parseDateStr } from "../Calendar";

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface DateRangePickerProps {
  /** Label untuk rentang tanggal */
  label?: string;
  /** Nilai rentang aktif */
  value?: DateRange;
  /** Handler saat rentang tanggal berubah */
  onChange?: (range: DateRange) => void;
  /** Custom class */
  className?: string;
  /** Nonaktifkan picker */
  disabled?: boolean;
}

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Ags",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

function formatShortDate(str?: string): string {
  if (!str) return "";
  const d = parseDateStr(str);
  if (!d) return str;
  return `${d.getDate()} ${MONTH_SHORT[d.getMonth()]} ${d.getFullYear()}`;
}

export function DateRangePicker({
  label,
  value = { startDate: "", endDate: "" },
  onChange,
  className,
  disabled = false,
}: DateRangePickerProps) {
  const { startDate, endDate } = value;
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click & Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (disabled) return;
    setIsOpen((prev) => !prev);
  };

  const handlePreset = (days: number) => {
    if (disabled) return;
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - (days - 1));

    onChange?.({
      startDate: formatDateStr(start),
      endDate: formatDateStr(end),
    });
  };

  const handleThisMonth = () => {
    if (disabled) return;
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    onChange?.({
      startDate: formatDateStr(start),
      endDate: formatDateStr(end),
    });
  };

  // Calculate days difference
  let diffDays = 0;
  if (startDate && endDate) {
    const s = new Date(startDate);
    const e = new Date(endDate);
    const diffTime = e.getTime() - s.getTime();
    diffDays = Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24)) + 1);
  }

  return (
    <div
      ref={containerRef}
      className={`${styles.wrapper} ${isOpen ? styles.isOpen : ""} ${className || ""}`}
    >
      {label && <label className={styles.label} onClick={handleToggle}>{label}</label>}

      <div className={styles.rangeCard}>
        <button
          type="button"
          className={styles.triggerBox}
          onClick={handleToggle}
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        >
          <div className={styles.datesSpan}>
            <span className={startDate ? styles.datePill : styles.datePlaceholder}>
              {startDate ? formatShortDate(startDate) : "Mulai"}
            </span>

            <span className={styles.arrowSep}>→</span>

            <span className={endDate ? styles.datePill : styles.datePlaceholder}>
              {endDate ? formatShortDate(endDate) : "Selesai"}
            </span>
          </div>

          <div className={styles.rightGroup}>
            {diffDays > 0 && (
              <span className={styles.durationBadge}>
                {diffDays} hari
              </span>
            )}
            <span className={`${styles.chevronSlot} ${isOpen ? styles.chevronRotated : ""}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </div>
        </button>

        {/* Floating Custom Range Calendar Popover */}
        {isOpen && (
          <div className={styles.popover} role="dialog" aria-modal="true">
            <Calendar
              mode="range"
              rangeValue={{ startDate, endDate }}
              onRangeChange={(range) => {
                onChange?.(range);
                if (range.startDate && range.endDate) {
                  setIsOpen(false);
                }
              }}
              showTodayButton
              showClearButton={Boolean(startDate || endDate)}
              onClear={() => {
                onChange?.({ startDate: "", endDate: "" });
                setIsOpen(false);
              }}
            />
          </div>
        )}

        {!disabled && (
          <div className={styles.presetsRow}>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(7)}
            >
              7 Hari Terakhir
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(30)}
            >
              30 Hari Terakhir
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(90)}
            >
              90 Hari
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={handleThisMonth}
            >
              Bulan Ini
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

DateRangePicker.displayName = "DateRangePicker";
export default DateRangePicker;
