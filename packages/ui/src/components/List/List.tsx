import React from "react";
import styles from "./List.module.css";

export interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Garis pemisah antar item */
  divided?: boolean;
  /** Bingkai di sekeliling list */
  bordered?: boolean;
  size?: "sm" | "md" | "lg";
}

export const List = React.forwardRef<HTMLUListElement, ListProps>(
  ({ divided = true, bordered = false, size = "md", className, ...props }, ref) => (
    <ul
      ref={ref}
      className={[styles.list, styles[size], divided && styles.divided, bordered && styles.bordered, className].filter(Boolean).join(" ")}
      {...props}
    />
  )
);
List.displayName = "List";

export interface ListItemProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "title"> {
  /** Elemen di kiri (avatar, ikon) */
  leading?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Elemen di kanan (badge, tombol) */
  trailing?: React.ReactNode;
  /** Jadikan item bisa diklik dan difokus dengan keyboard */
  interactive?: boolean;
  active?: boolean;
  disabled?: boolean;
}

export const ListItem = React.forwardRef<HTMLLIElement, ListItemProps>(
  ({ leading, title, description, trailing, interactive = false, active = false, disabled = false, className, children, onClick, onKeyDown, ...props }, ref) => (
    <li
      ref={ref}
      aria-disabled={disabled || undefined}
      aria-current={active || undefined}
      tabIndex={interactive && !disabled ? 0 : undefined}
      role={interactive ? "button" : undefined}
      className={[styles.item, interactive && styles.interactive, active && styles.active, disabled && styles.disabled, className].filter(Boolean).join(" ")}
      onClick={disabled ? undefined : onClick}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (interactive && !disabled && (e.key === "Enter" || e.key === " ") && e.target === e.currentTarget) {
          e.preventDefault();
          e.currentTarget.click();
        }
      }}
      {...props}
    >
      {leading && <span className={styles.leading}>{leading}</span>}
      <span className={styles.content}>
        {title && <span className={styles.title}>{title}</span>}
        {description && <span className={styles.description}>{description}</span>}
        {children}
      </span>
      {trailing && <span className={styles.trailing}>{trailing}</span>}
    </li>
  )
);
ListItem.displayName = "ListItem";
