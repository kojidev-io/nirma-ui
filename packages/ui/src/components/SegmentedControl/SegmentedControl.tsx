import React, { useRef } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./SegmentedControl.module.css";

export interface SegmentedOption {
  label: React.ReactNode;
  value: string;
  disabled?: boolean;
  /** Ikon di sisi kiri label */
  icon?: React.ReactNode;
}

export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Daftar segmen */
  options: SegmentedOption[];
  /** Nilai terpilih (terkontrol) */
  value?: string;
  /** Nilai awal (tidak terkontrol); default segmen pertama yang aktif */
  defaultValue?: string;
  /** Dipanggil dengan nilai segmen baru */
  onValueChange?: (value: string) => void;
  /** Ukuran kontrol */
  size?: "sm" | "md" | "lg";
  /** Lebarkan kontrol memenuhi container dengan segmen sama lebar */
  fullWidth?: boolean;
  /** Nonaktifkan semua segmen */
  disabled?: boolean;
  /** Label aksesibel untuk grup */
  "aria-label"?: string;
}

export const SegmentedControl = React.forwardRef<HTMLDivElement, SegmentedControlProps>(
  ({ options, value: valueProp, defaultValue, onValueChange, size = "md", fullWidth = false, disabled = false, className, onKeyDown, ...props }, ref) => {
    const firstEnabled = options.find((o) => !o.disabled)?.value ?? "";
    const [value, setValue] = useControllable<string>(valueProp, defaultValue ?? firstEnabled, onValueChange);
    const groupRef = useRef<HTMLDivElement | null>(null);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented || disabled) return;
      const enabled = options.filter((o) => !o.disabled);
      const i = enabled.findIndex((o) => o.value === value);
      let next = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % enabled.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + enabled.length) % enabled.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = enabled.length - 1;
      if (next < 0) return;
      e.preventDefault();
      const target = enabled[next];
      setValue(target.value);
      requestAnimationFrame(() => groupRef.current?.querySelector<HTMLElement>(`[data-value="${CSS.escape(target.value)}"]`)?.focus());
    };

    return (
      <div
        ref={(node) => {
          groupRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        role="radiogroup"
        aria-disabled={disabled || undefined}
        className={[styles.root, styles[size], fullWidth && styles.full, disabled && styles.disabled, className].filter(Boolean).join(" ")}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              data-value={o.value}
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              disabled={disabled || o.disabled}
              className={`${styles.segment} ${active ? styles.active : ""}`}
              onClick={() => setValue(o.value)}
            >
              {o.icon && <span className={styles.icon} aria-hidden="true">{o.icon}</span>}
              {o.label}
            </button>
          );
        })}
      </div>
    );
  }
);

SegmentedControl.displayName = "SegmentedControl";
