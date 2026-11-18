import React, { useState, useRef, useEffect } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./TimePicker.module.css";
import { TimeView } from "./TimeView";
import { useMessages } from "../../i18n";

export interface TimePickerProps {
  /** Label teks untuk pemilih waktu */
  label?: string;
  /** Nilai waktu dalam format HH:mm */
  value?: string;
  /** Nilai awal untuk mode uncontrolled */
  defaultValue?: string;
  /** Handler saat waktu berubah */
  onChange?: (time: string) => void;
  /** Teks placeholder */
  placeholder?: string;
  /** Teks panduan pembantu */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran input */
  size?: "sm" | "md" | "lg";
  /** Tampilkan tombol pintasan cepat */
  showPresets?: boolean;
  /** Nonaktifkan input */
  disabled?: boolean;
  /** Tandai input wajib diisi */
  required?: boolean;
  /** Tampilkan tombol clear (x) */
  isClearable?: boolean;
  /** Format 12 jam (AM/PM) */
  use12Hours?: boolean;
  /** Kelipatan menit */
  minuteStep?: number;
  /** Custom class name */
  className?: string;
  /** ID elemen */
  id?: string;
}

export const TimePicker = React.forwardRef<HTMLDivElement, TimePickerProps>(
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
      disabled = false,
      required = false,
      isClearable = true,
      use12Hours = false,
      minuteStep = 1,
      className,
      id,
    },
    ref
  ) => {
    const msg = useMessages();
    const placeholder = placeholderProp ?? msg.timePlaceholder;
    const [value, setValue] = useControllable<string>(valueProp, defaultValue, onChange);
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Merge forwarded ref with internal ref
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

    const handlePreset = (timeStr: string) => {
      if (disabled) return;
      if (timeStr === "now") {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        setValue(`${hh}:${mm}`);
      } else {
        setValue(timeStr);
      }
    };

    const formatDisplay = (timeVal: string) => {
      if (!timeVal) return "";
      if (!use12Hours) return timeVal;
      const parts = timeVal.split(":");
      const h = parseInt(parts[0], 10);
      const m = parts[1] || "00";
      const isPm = h >= 12;
      const h12 = h % 12 === 0 ? 12 : h % 12;
      return `${String(h12).padStart(2, "0")}:${m} ${isPm ? "PM" : "AM"}`;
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
          <span className={styles.clockIcon}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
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
                title={msg.clearTime}
                aria-label={msg.clearTime}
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

          {/* Custom Floating Time Picker Popover */}
          {isOpen && (
            <div className={styles.popover} role="dialog" aria-modal="true">
              <TimeView
                value={value}
                onChange={(t) => {
                  setValue(t);
                }}
                use12Hours={use12Hours}
                minuteStep={minuteStep}
                showPresets={showPresets}
                onConfirm={() => setIsOpen(false)}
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
              onClick={() => handlePreset("now")}
            >
              {msg.now}
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset("09:00")}
            >
              09:00
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset("13:00")}
            >
              13:00
            </button>
            <button
              type="button"
              className={styles.presetBtn}
              onClick={() => handlePreset("17:00")}
            >
              17:00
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

TimePicker.displayName = "TimePicker";
export default TimePicker;
