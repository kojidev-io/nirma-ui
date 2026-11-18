import React, { useEffect, useId, useState } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./NumberInput.module.css";
import { useMessages } from "../../i18n";

export interface NumberInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "value" | "defaultValue" | "onChange" | "type" | "min" | "max" | "step"> {
  /** Nilai angka (terkontrol); `null` berarti kosong */
  value?: number | null;
  /** Nilai awal (tidak terkontrol) */
  defaultValue?: number | null;
  /** Dipanggil dengan angka baru, atau `null` saat dikosongkan */
  onValueChange?: (value: number | null) => void;
  /** Nilai minimum */
  min?: number;
  /** Nilai maksimum */
  max?: number;
  /** Selisih tiap klik tombol atau tombol panah */
  step?: number;
  /** Jumlah angka di belakang koma; default mengikuti `step` */
  precision?: number;
  /** Label teks di atas field */
  label?: string;
  /** Teks bantuan di bawah field. Disembunyikan saat `error` terisi */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran kontrol */
  size?: "sm" | "md" | "lg";
  /** Tampilkan tombol − dan + */
  showControls?: boolean;
}

const decimalsOf = (n: number) => (String(n).split(".")[1] ?? "").length;

export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      value: valueProp,
      defaultValue = null,
      onValueChange,
      min = -Infinity,
      max = Infinity,
      step = 1,
      precision,
      label,
      helperText,
      error,
      size = "md",
      showControls = true,
      disabled,
      required,
      readOnly,
      id,
      className,
      onBlur,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const msg = useMessages();
    const [value, setValue] = useControllable<number | null>(valueProp, defaultValue, onValueChange);
    const decimals = precision ?? decimalsOf(step);
    const format = (n: number | null) => (n === null ? "" : n.toFixed(decimals));
    const [text, setText] = useState(format(value));
    const autoId = useId();
    const inputId = id ?? autoId;

    useEffect(() => setText(format(value)), [value, decimals]); // eslint-disable-line react-hooks/exhaustive-deps

    const clamp = (n: number) => Number(Math.min(max, Math.max(min, n)).toFixed(decimals));

    // Teks yang tampil mengikuti `value` lewat efek di atas. Hanya bila nilai tidak berubah
    // (mis. sudah di batas) teks dinormalkan langsung; jika tidak, pada mode terkontrol
    // tampilan akan menyimpang dari `value` saat parent menolak perubahan.
    const apply = (next: number | null) => {
      setValue(next);
      if (next === value) setText(format(next));
    };

    const commit = (raw: string) => {
      const trimmed = raw.trim().replace(",", ".");
      if (trimmed === "" || trimmed === "-") {
        apply(null);
        return;
      }
      const n = Number(trimmed);
      if (Number.isNaN(n)) {
        setText(format(value));
        return;
      }
      apply(clamp(n));
    };

    const stepBy = (dir: 1 | -1) => {
      if (disabled || readOnly) return;
      const base = value ?? (Number.isFinite(min) ? min - (dir === 1 ? step : -step) : 0);
      apply(clamp(base + dir * step));
    };

    const atMin = value !== null && value <= min;
    const atMax = value !== null && value >= max;

    return (
      <div className={[styles.wrapper, error && styles.hasError, className].filter(Boolean).join(" ")}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}

        <div className={`${styles.group} ${styles[size]}`}>
          {showControls && (
            <button type="button" className={styles.btn} tabIndex={-1} aria-label={msg.decrease} disabled={disabled || readOnly || atMin} onClick={() => stepBy(-1)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          )}
          <input
            ref={ref}
            id={inputId}
            type="text"
            inputMode={decimals > 0 ? "decimal" : "numeric"}
            role="spinbutton"
            aria-valuemin={Number.isFinite(min) ? min : undefined}
            aria-valuemax={Number.isFinite(max) ? max : undefined}
            aria-valuenow={value ?? undefined}
            aria-invalid={Boolean(error)}
            autoComplete="off"
            disabled={disabled}
            required={required}
            readOnly={readOnly}
            className={styles.input}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={(e) => {
              commit(e.target.value);
              onBlur?.(e);
            }}
            onKeyDown={(e) => {
              onKeyDown?.(e);
              if (e.defaultPrevented) return;
              if (e.key === "ArrowUp") {
                e.preventDefault();
                stepBy(1);
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                stepBy(-1);
              } else if (e.key === "Enter") {
                commit(e.currentTarget.value);
              }
            }}
            {...props}
          />
          {showControls && (
            <button type="button" className={styles.btn} tabIndex={-1} aria-label={msg.increase} disabled={disabled || readOnly || atMax} onClick={() => stepBy(1)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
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
);

NumberInput.displayName = "NumberInput";
