import React from "react";
import styles from "./Breadcrumb.module.css";
import { useMessages } from "../../i18n";

export interface BreadcrumbItemData {
  /** Teks item */
  label: React.ReactNode;
  /** Tautan tujuan; jika kosong dan ada `onClick`, dirender sebagai tombol */
  href?: string;
  /** Handler klik (untuk navigasi client-side) */
  onClick?: (e: React.MouseEvent) => void;
}

export interface BreadcrumbProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Daftar item dari paling awal; item terakhir dianggap halaman saat ini */
  items: BreadcrumbItemData[];
  /** Pemisah antar item */
  separator?: React.ReactNode;
}

export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ items, separator = "/", className, ...props }, ref) => {
    const msg = useMessages();
    return (
    <nav ref={ref} aria-label={msg.breadcrumb} className={[styles.nav, className].filter(Boolean).join(" ")} {...props}>
      <ol className={styles.list}>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={i} className={styles.item}>
              {isLast ? (
                <span className={styles.current} aria-current="page">
                  {item.label}
                </span>
              ) : item.href ? (
                <a className={styles.link} href={item.href} onClick={item.onClick}>
                  {item.label}
                </a>
              ) : item.onClick ? (
                <button type="button" className={styles.link} onClick={item.onClick}>
                  {item.label}
                </button>
              ) : (
                <span className={styles.text}>{item.label}</span>
              )}
              {!isLast && (
                <span className={styles.separator} aria-hidden="true">
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
  }
);

Breadcrumb.displayName = "Breadcrumb";
