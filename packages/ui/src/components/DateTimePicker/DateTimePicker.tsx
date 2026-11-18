import React, { useState, useRef, useEffect } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./DateTimePicker.module.css";
import { Calendar, formatDateStr, parseDateStr } from "../Calendar";
import { TimeView } from "../TimePicker/TimeView";
import { useMessages } from "../../i18n";

export interface DateTimePickerProps {
  /** Label teks untuk pemilih tanggal & waktu */
  label?: string;
  /** Nilai tanggal & waktu dalam format "YYYY-MM-DD HH:mm" */
  value?: string;
  /** Nilai awal untuk mode uncontrolled */
  defaultValue?: string;
  /** Handler saat tanggal atau waktu berubah */
  onChange?: (dateTime: string) => void;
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
  /** Gunakan format 12 jam (AM/PM) */
  use12Hours?: boolean;
  /** Nonaktifkan input */
  disabled?: boolean;
  /** Tandai input wajib diisi */
  required?: boolean;
  /** Tampilkan tombol clear (x) */
  isClearable?: boolean;
  /** Format tampilan kustom */
  formatDisplay?: (dateTimeStr: string) => string;
  /** Custom class name */
  className?: string;
  /** ID elemen */
  id?: string;
}

function splitDateTime(val?: string): { date: string; time: string } {
  if (!val) {
    const now = new Date();
    const d = formatDateStr(now);
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    return { date: d, time: `${h}:${m}` };
  }
  const clean = val.replace("T", " ");
  const parts = clean.split(" ");
  return {
    date: parts[0] || formatDateStr(new Date()),
    time: parts[1] || "09:00",
  };
}

export const DateTimePicker = React.forwardRef<HTMLDivElement, DateTimePickerProps>(
  (
    {
      label,
      value: valueProp,
      defaultValue = "",
      onChange,
      placeholder: placeholderProp,
      helperText,
      error,
      size = "md",
      showPresets = true,
      minDate,
      maxDate,
      isDateDisabled,
      firstDayOfWeek,
      use12Hours = false,
      disabled = false,
      required = false,
      isClearable = true,
      formatDisplay: formatDisplayProp,
      className,
      id,
    },
    ref
  ) => {
    const msg = useMessages();
    const placeholder = placeholderProp ?? msg.dateTimePlaceholder;
    const defaultFormatDateTime = (val: string): string => {
      if (!val) return "";
      const { date, time } = splitDateTime(val);
      const d = parseDateStr(date);
      if (!d) return val;
      return `${msg.formatDate(d.getDate(), d.getMonth(), d.getFullYear())}, ${time}`;
    };
    const formatDisplay = formatDisplayProp ?? defaultFormatDateTime;
    const [value, setValue] = useControllable<string>(valueProp, defaultValue, onChange);
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Intermediate selection during popover session
    const [tempDate, setTempDate] = useState<string>(() => splitDateTime(value).date);
    const [tempTime, setTempTime] = useState<string>(() => splitDateTime(value).time);

    // Sync temp state when popover opens or value changes
    useEffect(() => {
      if (value) {
        const parsed = splitDateTime(value);
        setTempDate(parsed.date);
        setTempTime(parsed.time);
      }
    }, [value, isOpen]);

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

    const handleApply = () => {
      setValue(`${tempDate} ${tempTime}`);
      setIsOpen(false);
    };

    const handleCancel = () => {
      if (value) {
        const parsed = splitDateTime(value);
        setTempDate(parsed.date);
        setTempTime(parsed.time);
      }
      setIsOpen(false);
    };

    const handlePreset = (type: "now" | "today-9" | "today-17" | "tomorrow-9" | "plus-24h") => {
      if (disabled) return;
      const now = new Date();
      let targetDate = new Date();
      let h = "09";
      let m = "00";

      if (type === "now") {
        h = String(now.getHours()).padStart(2, "0");
        m = String(now.getMinutes()).padStart(2, "0");
      } else if (type === "today-9") {
        h = "09";
        m = "00";
      } else if (type === "today-17") {
        h = "17";
        m = "00";
      } else if (type === "tomorrow-9") {
        targetDate.setDate(targetDate.getDate() + 1);
        h = "09";
        m = "00";
      } else if (type === "plus-24h") {
        targetDate.setDate(targetDate.getDate() + 1);
        h = String(now.getHours()).padStart(2, "0");
        m = String(now.getMinutes()).padStart(2, "0");
      }

      const dStr = formatDateStr(targetDate);
      const tStr = `${h}:${m}`;
      setTempDate(dStr);
      setTempTime(tStr);
      setValue(`${dStr} ${tStr}`);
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
          <span className={styles.dateTimeIcon}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
              <polyline points="12 14 12 17 15 17" />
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
                title={msg.clearDateTime}
                aria-label={msg.clearDateTime}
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

          {/* Custom Floating Dual Pane DateTime Popover */}
          {isOpen && (
            <div className={styles.popover} role="dialog" aria-modal="true">
              <div className={styles.dualPanes}>
                <div className={styles.paneCalendar}>
                  <Calendar
                    mode="single"
                    value={tempDate}
                    onChange={(d) => setTempDate(d)}
                    minDate={minDate}
                    maxDate={maxDate}
                    isDateDisabled={isDateDisabled}
                    firstDayOfWeek={firstDayOfWeek}
                    showTodayButton
                    showClearButton={false}
                  />
                </div>
                <div className={styles.paneTime}>
                  <TimeView
                    value={tempTime}
                    onChange={(t) => setTempTime(t)}
                    use12Hours={use12Hours}
                    showPresets
                  />
                </div>
              </div>

              {/* Popover Footer */}
              <div className={styles.popoverFooter}>
                <div className={styles.selectedSummary}>
                  <span>{msg.selection}</span>
                  <span className={styles.summaryBadge}>
                    {tempDate ? defaultFormatDateTime(`${tempDate} ${tempTime}`) : msg.notSet}
                  </span>
                </div>

                <div className={styles.footerButtons}>
                  <button
                    type="button"
                    className={styles.cancelBtn}
                    onClick={handleCancel}
                  >
                    {msg.cancel}
                  </button>
                  <button
                    type="button"
                    className={styles.applyBtn}
                    onClick={handleApply}
                  >
                    {msg.apply}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Presets Row below input */}
        {showPresets && !disabled && (
          <div className={styles.presetsRow}>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset("now")}
            >
              {msg.now}
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset("today-9")}
            >
              {msg.todayAt("09:00")}
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset("today-17")}
            >
              {msg.todayAt("17:00")}
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset("tomorrow-9")}
            >
              {msg.tomorrowAt("09:00")}
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset("plus-24h")}
            >
              {msg.plus24Hours}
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

DateTimePicker.displayName = "DateTimePicker";
export default DateTimePicker;
