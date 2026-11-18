import React, { useRef, useState } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Rating.module.css";
import { useMessages } from "../../i18n";

export interface RatingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Nilai saat ini, 0 = belum dinilai (terkontrol) */
  value?: number;
  /** Nilai awal (tidak terkontrol) */
  defaultValue?: number;
  /** Dipanggil dengan nilai baru */
  onValueChange?: (value: number) => void;
  /** Jumlah bintang */
  max?: number;
  /** Ukuran bintang */
  size?: "sm" | "md" | "lg";
  /** Hanya tampilkan nilai, tanpa interaksi */
  readOnly?: boolean;
  /** Nonaktifkan interaksi */
  disabled?: boolean;
  /** Klik bintang yang sama untuk mengosongkan nilai */
  allowClear?: boolean;
  /** Label aksesibel untuk grup */
  "aria-label"?: string;
}

const Star = ({ filled }: { filled: boolean }) => (
  <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2.5 15.1 8.8 22 9.8 17 14.7 18.2 21.5 12 18.2 5.8 21.5 7 14.7 2 9.8 8.9 8.8" />
  </svg>
);

export const Rating = React.forwardRef<HTMLDivElement, RatingProps>(
  (
    { value: valueProp, defaultValue = 0, onValueChange, max = 5, size = "md", readOnly = false, disabled = false, allowClear = true, className, "aria-label": ariaLabelProp, ...props },
    ref
  ) => {
    const msg = useMessages();
    const ariaLabel = ariaLabelProp ?? msg.rating;
    const [value, setValue] = useControllable<number>(valueProp, defaultValue, onValueChange);
    const [hover, setHover] = useState(0);
    const groupRef = useRef<HTMLDivElement | null>(null);
    const shown = hover || value;
    const cls = [styles.root, styles[size], disabled && styles.disabled, className].filter(Boolean).join(" ");

    if (readOnly) {
      return (
        <div ref={ref} role="img" aria-label={`${ariaLabel}: ${msg.nOfM(value, max)}`} className={cls} {...props}>
          {Array.from({ length: max }, (_, i) => (
            <span key={i} className={`${styles.star} ${i < value ? styles.on : ""}`}>
              <Star filled={i < value} />
            </span>
          ))}
        </div>
      );
    }

    const select = (n: number) => {
      if (disabled) return;
      setValue(allowClear && n === value ? 0 : n);
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;
      let next = value;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(max, value + 1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(0, value - 1);
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = max;
      else return;
      e.preventDefault();
      setValue(next);
      requestAnimationFrame(() => {
        const radios = groupRef.current?.querySelectorAll<HTMLElement>('[role="radio"]');
        radios?.[Math.max(0, next - 1)]?.focus();
      });
    };

    return (
      <div
        ref={(node) => {
          groupRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        role="radiogroup"
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        className={cls}
        onMouseLeave={() => setHover(0)}
        onKeyDown={onKeyDown}
        {...props}
      >
        {Array.from({ length: max }, (_, i) => {
          const n = i + 1;
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={value === n}
              aria-label={msg.nOfM(n, max)}
              tabIndex={value === n || (value === 0 && n === 1) ? 0 : -1}
              disabled={disabled}
              className={`${styles.star} ${styles.button} ${n <= shown ? styles.on : ""}`}
              onMouseEnter={() => !disabled && setHover(n)}
              onClick={() => select(n)}
            >
              <Star filled={n <= shown} />
            </button>
          );
        })}
      </div>
    );
  }
);

Rating.displayName = "Rating";
