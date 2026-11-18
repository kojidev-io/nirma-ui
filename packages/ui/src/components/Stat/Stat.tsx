import React from "react";
import styles from "./Stat.module.css";

export interface StatProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Nama metrik */
  label: React.ReactNode;
  /** Nilai utama */
  value: React.ReactNode;
  /** Teks perubahan, mis. "+12,5%" */
  change?: React.ReactNode;
  /** Arah tren; menentukan warna dan panah pada `change` */
  trend?: "up" | "down" | "neutral";
  /** Teks pelengkap, mis. "dibanding bulan lalu" */
  helper?: React.ReactNode;
  /** Ikon di pojok kanan atas */
  icon?: React.ReactNode;
}

const Arrow = ({ up }: { up: boolean }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {up ? <path d="m5 15 7-7 7 7" /> : <path d="m5 9 7 7 7-7" />}
  </svg>
);

export const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  ({ label, value, change, trend = "neutral", helper, icon, className, ...props }, ref) => (
    <div ref={ref} className={[styles.stat, className].filter(Boolean).join(" ")} {...props}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        {icon && <span className={styles.icon}>{icon}</span>}
      </div>
      <div className={styles.value}>{value}</div>
      {(change || helper) && (
        <div className={styles.foot}>
          {change && (
            <span className={`${styles.change} ${styles[trend]}`}>
              {trend !== "neutral" && <Arrow up={trend === "up"} />}
              {change}
            </span>
          )}
          {helper && <span className={styles.helper}>{helper}</span>}
        </div>
      )}
    </div>
  )
);
Stat.displayName = "Stat";
