import React from "react";
import styles from "./Badge.module.css";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Gaya visual badge */
  variant?: "default" | "primary" | "secondary" | "success" | "warning" | "danger" | "outline";
  /** Ukuran badge */
  size?: "sm" | "md" | "lg";
  /** Tampilkan titik indikator status */
  dot?: boolean;
  /** Titik dot berkedip (pulsing dot) */
  ping?: boolean;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      children,
      variant = "default",
      size = "md",
      dot = false,
      ping = false,
      className,
      ...props
    },
    ref
  ) => {
    const classNames = [
      styles.badge,
      styles[variant],
      styles[size],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span ref={ref} className={classNames} {...props}>
        {dot && (
          <span className={styles.dotWrapper}>
            {ping && <span className={styles.dotPing} />}
            <span className={styles.dot} />
          </span>
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
