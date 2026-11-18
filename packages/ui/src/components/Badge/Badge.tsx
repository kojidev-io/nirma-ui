import React from "react";
import styles from "./Badge.module.css";
import { useMessages } from "../../i18n";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Gaya visual badge */
  variant?: "default" | "primary" | "secondary" | "success" | "warning" | "danger" | "outline";
  /** Ukuran badge */
  size?: "sm" | "md" | "lg";
  /** Tampilkan titik indikator status */
  dot?: boolean;
  /** Titik dot berkedip (pulsing dot) */
  ping?: boolean;
  /** Ikon di sisi kiri teks */
  icon?: React.ReactNode;
  /** Jika diisi, tampilkan tombol hapus (x) dan panggil handler ini saat diklik */
  onRemove?: () => void;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      children,
      variant = "default",
      size = "md",
      dot = false,
      ping = false,
      icon,
      onRemove,
      className,
      ...props
    },
    ref
  ) => {
    const msg = useMessages();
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
        {icon}
        {children}
        {onRemove && (
          <button type="button" className={styles.remove} onClick={onRemove} aria-label={msg.remove}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        )}
      </span>
    );
  }
);

Badge.displayName = "Badge";
