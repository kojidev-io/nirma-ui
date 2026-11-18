import React from "react";
import styles from "./EmptyState.module.css";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Ikon di atas judul; isi `false` untuk menyembunyikan ikon bawaan */
  icon?: React.ReactNode | false;
  /** Judul utama */
  title: React.ReactNode;
  /** Penjelasan singkat */
  description?: React.ReactNode;
  /** Aksi utama, biasanya sebuah tombol */
  action?: React.ReactNode;
  /** Ukuran dan kepadatan ruang */
  size?: "sm" | "md" | "lg";
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, title, description, action, size = "md", className, children, ...props }, ref) => (
    <div ref={ref} className={[styles.root, styles[size], className].filter(Boolean).join(" ")} {...props}>
      {icon !== false && (
        <span className={styles.icon} aria-hidden="true">
          {icon ?? (
            <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
              <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
            </svg>
          )}
        </span>
      )}
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {children}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  )
);

EmptyState.displayName = "EmptyState";
