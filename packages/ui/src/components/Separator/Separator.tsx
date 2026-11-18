import React from "react";
import styles from "./Separator.module.css";

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Arah garis pemisah */
  orientation?: "horizontal" | "vertical";
  /** Teks di tengah garis (hanya untuk horizontal) */
  label?: React.ReactNode;
}

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ orientation = "horizontal", label, className, ...props }, ref) => (
    <div
      ref={ref}
      role="separator"
      aria-orientation={orientation}
      className={[styles.separator, styles[orientation], label && orientation === "horizontal" && styles.withLabel, className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {label && orientation === "horizontal" && <span className={styles.label}>{label}</span>}
    </div>
  )
);

Separator.displayName = "Separator";
