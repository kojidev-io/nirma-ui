import React, { useState, useRef, useEffect } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./DatePicker.module.css";
import { Calendar, formatDateStr, parseDateStr } from "../Calendar";

export interface DatePickerProps {
  /** Label teks untuk pemilih tanggal */
  label?: string;
  /** Nilai tanggal dalam format YYYY-MM-DD */
  value?: string;
  /** Nilai awal untuk mode uncontrolled */
  defaultValue?: string;
  /** Handler saat tanggal berubah */
  onChange?: (date: string) => void;
  /** Teks placeholder */
  placeholder?: string;
  /** Teks bantuan panduan */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran input */
  size?: "sm" | "md" | "lg";
  /** Tampilkan tombol pintasan cepat */
  showPresets?: boolean;
  /** Batas tanggal minimal (YYYY-MM-DD) */
  minDate?: string;
  /** Batas tanggal maksimal (YYYY-MM-DD) */
  maxDate?: string;
  /** Fungsi kustom untuk menonaktifkan tanggal tertentu */
  isDateDisabled?: (date: string) => boolean;
  /** Hari pertama dalam seminggu: 0 = Minggu, 1 = Senin */
  firstDayOfWeek?: 0 | 1;
  /** Nonaktifkan input */
  disabled?: boolean;
  /** Tandai input wajib diisi */
  required?: boolean;
  /** Tampilkan tombol clear (x) */
  isClearable?: boolean;
  /** Format tampilan tanggal */
  formatDisplay?: (dateStr: string) => string;
  /** Custom class name */
  className?: string;
  /** ID elemen */
  id?: string;
}

const DEFAULT_MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function defaultFormat(dateStr: string): string {
  if (!dateStr) return "";
  const d = parseDateStr(dateStr);
  if (!d) return dateStr;
  return `${d.getDate()} ${DEFAULT_MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
}

export const DatePicker = React.forwardRef<HTMLDivElement, DatePickerProps>(
  (
    {
      label,
      value: valueProp,
      defaultValue = "",
      onChange,
      placeholder = "Pilih tanggal...",
      helperText,
      error,
      size = "md",
      showPresets = true,
      minDate,
      maxDate,
      isDateDisabled,
      firstDayOfWeek,
      disabled = false,
      required = false,
      isClearable = true,
      formatDisplay = defaultFormat,
      className,
      id,
    },
    ref
  ) => {
    const [value, setValue] = useControllable<string>(valueProp, defaultValue, onChange);
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Forward ref handling
    useEffect(() => {
      if (typeof ref === "function") {
        ref(containerRef.current);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = containerRef.current;
      }
    }, [ref]);

    // Close on click outside & Escape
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

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      setValue("");
    };

    const handlePreset = (offsetDays: number) => {
      if (disabled) return;
      const target = new Date();
      target.setDate(target.getDate() + offsetDays);
      setValue(formatDateStr(target));
    };

    const handleDateSelect = (selectedDate: string) => {
      setValue(selectedDate);
      setIsOpen(false);
    };

    const inputClasses = [
      styles.displayInput,
      styles[size],
      !value ? styles.placeholder : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={containerRef}
        id={id}
        className={`${styles.wrapper} ${isOpen ? styles.isOpen : ""} ${error ? styles.hasError : ""} ${className || ""}`}
      >
        {label && (
          <label className={styles.label} onClick={handleToggle}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}

        <div className={styles.inputGroup}>
          <span className={styles.calendarIcon}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </span>

          <button
            type="button"
            className={inputClasses}
            disabled={disabled}
            onClick={handleToggle}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            aria-invalid={Boolean(error)}
          >
            {value ? formatDisplay(value) : placeholder}
          </button>

          <div className={styles.rightActions}>
            {isClearable && Boolean(value) && !disabled && (
              <button
                type="button"
                className={styles.clearBtn}
                onClick={handleClear}
                title="Hapus tanggal"
                aria-label="Hapus tanggal"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}

            <span className={`${styles.chevronSlot} ${isOpen ? styles.chevronRotated : ""}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </div>

          {/* Custom Floating Calendar Popover */}
          {isOpen && (
            <div className={styles.popover} role="dialog" aria-modal="true">
              <Calendar
                mode="single"
                value={value}
                onChange={handleDateSelect}
                minDate={minDate}
                maxDate={maxDate}
                isDateDisabled={isDateDisabled}
                firstDayOfWeek={firstDayOfWeek}
                showTodayButton
                showClearButton={Boolean(value)}
                onClear={() => {
                  setValue("");
                  setIsOpen(false);
                }}
              />
            </div>
          )}
        </div>

        {/* Quick Presets Row below input */}
        {showPresets && !disabled && (
          <div className={styles.presetsRow}>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(0)}
            >
              Hari ini
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(1)}
            >
              Besok
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(7)}
            >
              +7 Hari
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset(30)}
            >
              +30 Hari
            </button>
          </div>
        )}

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
);

DatePicker.displayName = "DatePicker";
export default DatePicker;
