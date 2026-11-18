import React from "react";
import styles from "./Spinner.module.css";

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Ukuran spinner */
  size?: "sm" | "md" | "lg";
  /** Label aksesibel untuk screen reader */
  label?: string;
}

export const Spinner = React.forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ size = "md", label = "Memuat", className, ...props }, ref) => (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      className={[styles.spinner, styles[size], className].filter(Boolean).join(" ")}
      {...props}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle className={styles.track} cx="12" cy="12" r="9" strokeWidth="3" />
        <path className={styles.arc} d="M21 12a9 9 0 0 0-9-9" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </span>
  )
);

Spinner.displayName = "Spinner";
