import { useId, useRef } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./OTPInput.module.css";
import { useMessages } from "../../i18n";

export interface OTPInputProps {
  /** Jumlah kotak */
  length?: number;
  /** Nilai kode (terkontrol) */
  value?: string;
  /** Nilai awal (tidak terkontrol) */
  defaultValue?: string;
  /** Dipanggil setiap kode berubah */
  onValueChange?: (value: string) => void;
  /** Dipanggil sekali saat semua kotak terisi */
  onComplete?: (value: string) => void;
  /** Jenis karakter yang diterima */
  type?: "numeric" | "alphanumeric";
  /** Sembunyikan karakter (seperti password) */
  mask?: boolean;
  /** Label teks di atas kotak */
  label?: string;
  /** Teks bantuan di bawah kotak. Disembunyikan saat `error` terisi */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran kotak */
  size?: "sm" | "md" | "lg";
  /** Nonaktifkan interaksi */
  disabled?: boolean;
  /** Fokus otomatis ke kotak pertama saat dimuat */
  autoFocus?: boolean;
  /** Nama field untuk submit form (input tersembunyi) */
  name?: string;
  /** Class tambahan untuk elemen root */
  className?: string;
}

export function OTPInput({
  length = 6,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onComplete,
  type = "numeric",
  mask = false,
  label,
  helperText,
  error,
  size = "md",
  disabled = false,
  autoFocus = false,
  name,
  className,
}: OTPInputProps) {
  const [value, setValue] = useControllable<string>(valueProp, defaultValue, onValueChange);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  // Nilai terbaru yang diperbarui sinkron, agar handler onFocus tidak membaca nilai lama saat fokus pindah di event yang sama.
  const latest = useRef(valueProp ?? defaultValue);
  const labelId = useId();

  const msg = useMessages();
  const sanitize = (s: string) => (type === "numeric" ? s.replace(/\D/g, "") : s.replace(/[^a-zA-Z0-9]/g, ""));
  latest.current = value;
  const chars = Array.from({ length }, (_, i) => value[i] ?? "");

  const update = (next: string) => {
    const clean = next.slice(0, length);
    latest.current = clean;
    setValue(clean);
    if (clean.length === length && value.length !== length) onComplete?.(clean);
  };

  const focusAt = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();

  return (
    <div className={[styles.wrapper, error && styles.hasError, className].filter(Boolean).join(" ")}>
      {label && (
        <span id={labelId} className={styles.label}>
          {label}
        </span>
      )}

      <div role="group" aria-labelledby={label ? labelId : undefined} className={styles.boxes}>
        {chars.map((ch, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`${styles.box} ${styles[size]}`}
            type={mask ? "password" : "text"}
            inputMode={type === "numeric" ? "numeric" : "text"}
            autoComplete={i === 0 ? "one-time-code" : "off"}
            autoFocus={autoFocus && i === 0}
            maxLength={1}
            disabled={disabled}
            aria-label={msg.characterOf(i + 1, length)}
            aria-invalid={Boolean(error)}
            value={ch}
            onFocus={(e) => {
              // Jangan biarkan fokus melompat melewati kotak kosong pertama agar kode terisi berurutan.
              const target = Math.min(latest.current.length, length - 1);
              if (i > target) focusAt(target);
              else e.target.select();
            }}
            onChange={(e) => {
              const typed = sanitize(e.target.value).slice(-1);
              if (!typed) return;
              const arr = chars.slice(0, i);
              update(arr.join("") + typed + value.slice(i + 1));
              focusAt(i + 1);
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace") {
                e.preventDefault();
                if (ch) update(value.slice(0, i) + value.slice(i + 1));
                else if (i > 0) {
                  update(value.slice(0, i - 1) + value.slice(i));
                  focusAt(i - 1);
                }
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                focusAt(i - 1);
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                focusAt(Math.min(i + 1, value.length));
              }
            }}
            onPaste={(e) => {
              e.preventDefault();
              const pasted = sanitize(e.clipboardData.getData("text"));
              if (!pasted) return;
              update(pasted);
              focusAt(Math.min(pasted.length, length - 1));
            }}
          />
        ))}
      </div>

      {name && <input type="hidden" name={name} value={value} />}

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

OTPInput.displayName = "OTPInput";
