import React from "react";
import styles from "./Alert.module.css";
import { useMessages } from "../../i18n";

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Gaya dan makna pesan */
  variant?: "info" | "success" | "warning" | "danger";
  /** Judul tebal di atas isi pesan */
  title?: React.ReactNode;
  /** Ikon kustom; isi `false` untuk menyembunyikan ikon bawaan */
  icon?: React.ReactNode | false;
  /** Jika diisi, tampilkan tombol tutup (x) dan panggil handler ini saat diklik */
  onClose?: () => void;
}

const ICONS: Record<NonNullable<AlertProps["variant"]>, React.ReactNode> = {
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="11" x2="12" y2="16" />
      <line x1="12" y1="8" x2="12" y2="8" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="9" />
      <polyline points="8 12.5 11 15.5 16 9" />
    </>
  ),
  warning: (
    <>
      <path d="M10.3 4.3 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z" />
      <line x1="12" y1="10" x2="12" y2="14" />
      <line x1="12" y1="17" x2="12" y2="17" />
    </>
  ),
  danger: (
    <>
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="8" x2="12" y2="13" />
      <line x1="12" y1="16" x2="12" y2="16" />
    </>
  ),
};

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = "info", title, icon, onClose, children, className, ...props }, ref) => {
    const msg = useMessages();
    const urgent = variant === "danger" || variant === "warning";
    return (
      <div
        ref={ref}
        role={urgent ? "alert" : "status"}
        className={[styles.alert, styles[variant], className].filter(Boolean).join(" ")}
        {...props}
      >
        {icon !== false && (
          <span className={styles.icon} aria-hidden="true">
            {icon ?? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {ICONS[variant]}
              </svg>
            )}
          </span>
        )}
        <div className={styles.body}>
          {title && <div className={styles.title}>{title}</div>}
          {children && <div className={styles.description}>{children}</div>}
        </div>
        {onClose && (
          <button type="button" className={styles.close} onClick={onClose} aria-label={msg.close}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = "Alert";
