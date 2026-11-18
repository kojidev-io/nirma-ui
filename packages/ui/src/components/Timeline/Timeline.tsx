import React from "react";
import styles from "./Timeline.module.css";

export interface TimelineItemData {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Waktu atau tanggal kejadian */
  time?: React.ReactNode;
  /** Ikon kustom di dalam penanda */
  icon?: React.ReactNode;
  /** Warna penanda */
  status?: "default" | "primary" | "success" | "warning" | "danger";
}

export interface TimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  items: TimelineItemData[];
}

export const Timeline = React.forwardRef<HTMLOListElement, TimelineProps>(({ items, className, ...props }, ref) => (
  <ol ref={ref} className={[styles.timeline, className].filter(Boolean).join(" ")} {...props}>
    {items.map((item, i) => (
      <li key={i} className={styles.item}>
        <div className={styles.rail}>
          <span className={`${styles.marker} ${styles[item.status ?? "default"]}`}>{item.icon}</span>
          {i < items.length - 1 && <span className={styles.line} />}
        </div>
        <div className={styles.body}>
          <div className={styles.head}>
            <span className={styles.title}>{item.title}</span>
            {item.time && <span className={styles.time}>{item.time}</span>}
          </div>
          {item.description && <div className={styles.desc}>{item.description}</div>}
        </div>
      </li>
    ))}
  </ol>
));
Timeline.displayName = "Timeline";
