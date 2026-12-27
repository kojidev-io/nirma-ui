import { useState, useRef, useEffect, type SyntheticEvent } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./DateRangePicker.module.css";
import { Calendar, formatDateStr, parseDateStr } from "../Calendar";
import { useMessages } from "../../i18n";

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface DateRangePickerProps {
  /** Label untuk rentang tanggal */
  label?: string;
  /** Nilai rentang aktif */
  value?: DateRange;
  /** Nilai awal untuk mode uncontrolled */
  defaultValue?: DateRange;
  /** Handler saat rentang tanggal berubah */
  onChange?: (range: DateRange) => void;
  /** Custom class */
  className?: string;
  /** Nonaktifkan picker */
  disabled?: boolean;
  /** Batas tanggal minimal (YYYY-MM-DD) */
  minDate?: string;
  /** Batas tanggal maksimal (YYYY-MM-DD) */
  maxDate?: string;
  /** Hari pertama dalam seminggu: 0 = Minggu, 1 = Senin */
  firstDayOfWeek?: 0 | 1;
  /** Fungsi kustom untuk menonaktifkan tanggal tertentu */
  isDateDisabled?: (date: string) => boolean;
  /** Teks saat tanggal mulai belum dipilih */
  startPlaceholder?: string;
  /** Teks saat tanggal selesai belum dipilih */
  endPlaceholder?: string;
  /** Teks bantuan panduan */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran trigger */
  size?: "sm" | "md" | "lg";
  /** Tampilkan tombol pintasan cepat */
  showPresets?: boolean;
  /** Tandai field wajib diisi */
  required?: boolean;
  /** Tampilkan tombol hapus (x) saat ada nilai */
  isClearable?: boolean;
  /** Format tampilan kustom untuk setiap tanggal */
  formatDisplay?: (dateStr: string) => string;
  /** ID elemen */
  id?: string;
}

export function DateRangePicker({
  label,
  value: valueProp,
  defaultValue = { startDate: "", endDate: "" },
  onChange,
  className,
  disabled = false,
  minDate,
  maxDate,
  firstDayOfWeek,
  isDateDisabled,
  startPlaceholder: startPlaceholderProp,
  endPlaceholder: endPlaceholderProp,
  helperText,
  error,
  size = "md",
  showPresets = true,
  required = false,
  isClearable = true,
  formatDisplay: formatDisplayProp,
  id,
}: DateRangePickerProps) {
  const msg = useMessages();
  const startPlaceholder = startPlaceholderProp ?? msg.startPlaceholder;
  const endPlaceholder = endPlaceholderProp ?? msg.endPlaceholder;
  const formatDisplay =
    formatDisplayProp ??
    ((str: string) => {
      const d = parseDateStr(str);
      return d ? msg.formatDate(d.getDate(), d.getMonth(), d.getFullYear()) : str;
    });
  const [value, setValue] = useControllable<DateRange>(valueProp, defaultValue, onChange);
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

    setValue({
      startDate: formatDateStr(start),
      endDate: formatDateStr(end),
    });
  };

  const handleClear = (e: SyntheticEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setValue({ startDate: "", endDate: "" });
  };

  const handleThisMonth = () => {
    if (disabled) return;
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    setValue({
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
      id={id}
      className={`${styles.wrapper} ${styles[size]} ${isOpen ? styles.isOpen : ""} ${error ? styles.hasError : ""} ${className || ""}`}
    >
      {label && (
        <label className={styles.label} onClick={handleToggle}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}

      <div className={styles.rangeCard}>
        <button
          type="button"
          className={styles.triggerBox}
          onClick={handleToggle}
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-invalid={Boolean(error)}
        >
          <div className={styles.datesSpan}>
            <span className={startDate ? styles.datePill : styles.datePlaceholder}>
              {startDate ? formatDisplay(startDate) : startPlaceholder}
            </span>

            <span className={styles.arrowSep}>→</span>

            <span className={endDate ? styles.datePill : styles.datePlaceholder}>
              {endDate ? formatDisplay(endDate) : endPlaceholder}
            </span>
          </div>

          <div className={styles.rightGroup}>
            {diffDays > 0 && (
              <span className={styles.durationBadge}>
                {diffDays} {msg.days.toLowerCase()}
              </span>
            )}
            {isClearable && Boolean(startDate || endDate) && !disabled && (
              <span
                role="button"
                tabIndex={0}
                className={styles.clearBtn}
                title={msg.clearRange}
                aria-label={msg.clearRange}
                onClick={handleClear}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleClear(e);
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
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
              minDate={minDate}
              maxDate={maxDate}
              firstDayOfWeek={firstDayOfWeek}
              isDateDisabled={isDateDisabled}
              rangeValue={{ startDate, endDate }}
              onRangeChange={(range) => {
                setValue(range);
                if (range.startDate && range.endDate) {
                  setIsOpen(false);
                }
              }}
              showTodayButton
              showClearButton={Boolean(startDate || endDate)}
              onClear={() => {
                setValue({ startDate: "", endDate: "" });
                setIsOpen(false);
              }}
            />
          </div>
        )}

        {showPresets && !disabled && (
          <div className={styles.presetsRow}>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(7)}
            >
              {msg.last7Days}
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(30)}
            >
              {msg.last30Days}
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(90)}
            >
              {msg.last90Days}
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={handleThisMonth}
            >
              {msg.thisMonth}
            </button>
          </div>
        )}
      </div>

      {error ? (
        <span className={styles.errorText} role="alert">
          {error}
        </span>
      ) : helperText ? (
        <span className={styles.helperText}>{helperText}</span>
      ) : null}
    </div>
  );
}

DateRangePicker.displayName = "DateRangePicker";
export default DateRangePicker;
