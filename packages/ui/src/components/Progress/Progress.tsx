import React from "react";
import styles from "./Progress.module.css";

export interface ProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Nilai saat ini; kosongkan untuk mode indeterminate (animasi tanpa nilai) */
  value?: number;
  /** Nilai maksimum */
  max?: number;
  /** Ukuran / ketebalan bar */
  size?: "sm" | "md" | "lg";
  /** Warna bar */
  variant?: "primary" | "success" | "warning" | "danger";
  /** Label teks di atas bar */
  label?: string;
  /** Tampilkan persentase di samping label */
  showValue?: boolean;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    { value, max = 100, size = "md", variant = "primary", label, showValue = false, className, ...props },
    ref
  ) => {
    const indeterminate = value === undefined;
    const percent = indeterminate ? 0 : Math.min(100, Math.max(0, (value / max) * 100));

    return (
      <div ref={ref} className={[styles.root, className].filter(Boolean).join(" ")} {...props}>
        {(label || (showValue && !indeterminate)) && (
          <div className={styles.header}>
            <span>{label}</span>
            {showValue && !indeterminate && <span className={styles.value}>{Math.round(percent)}%</span>}
          </div>
        )}
        <div
          className={`${styles.track} ${styles[size]}`}
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={indeterminate ? undefined : value}
        >
          <div
            className={`${styles.bar} ${styles[variant]} ${indeterminate ? styles.indeterminate : ""}`}
            style={indeterminate ? undefined : { width: `${percent}%` }}
          />
        </div>
      </div>
    );
  }
);

Progress.displayName = "Progress";
