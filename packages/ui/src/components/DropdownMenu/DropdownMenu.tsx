import React, { useEffect, useId, useRef, useState } from "react";
import styles from "./DropdownMenu.module.css";

export interface DropdownMenuItem {
  /** Teks item */
  label?: React.ReactNode;
  /** Dipanggil saat item dipilih (klik atau Enter) */
  onSelect?: () => void;
  /** Ikon di sisi kiri */
  icon?: React.ReactNode;
  /** Nonaktifkan item */
  disabled?: boolean;
  /** Gaya destruktif (merah), mis. untuk "Hapus" */
  danger?: boolean;
  /** Render sebagai garis pemisah; properti lain diabaikan */
  separator?: boolean;
}

export interface DropdownMenuProps {
  /** Elemen pemicu menu */
  children: React.ReactElement;
  /** Daftar item menu */
  items: DropdownMenuItem[];
  /** Perataan menu terhadap pemicu */
  align?: "start" | "end";
  /** Class tambahan untuk elemen pembungkus */
  className?: string;
}

export function DropdownMenu({ children, items, align = "start", className }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const id = useId();

  const focusTrigger = () => rootRef.current?.querySelector<HTMLElement>("[data-menu-trigger] > *")?.focus();
  const close = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) focusTrigger();
  };

  const enabledItems = () =>
    Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)') ?? []);

  useEffect(() => {
    if (!open) return;
    enabledItems()[0]?.focus();
    const onMouseDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [open]);

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    const list = enabledItems();
    const index = list.indexOf(document.activeElement as HTMLButtonElement);
    let next = -1;
    if (e.key === "ArrowDown") next = (index + 1) % list.length;
    else if (e.key === "ArrowUp") next = (index - 1 + list.length) % list.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = list.length - 1;
    else if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    } else if (e.key === "Tab") {
      setOpen(false);
      return;
    }
    if (next >= 0) {
      e.preventDefault();
      list[next]?.focus();
    }
  };

  const trigger = React.isValidElement<Record<string, unknown>>(children)
    ? React.cloneElement(children, { "aria-haspopup": "menu", "aria-expanded": open, "aria-controls": open ? id : undefined })
    : children;

  return (
    <span ref={rootRef} className={[styles.wrapper, className].filter(Boolean).join(" ")}>
      <span
        data-menu-trigger=""
        className={styles.trigger}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {trigger}
      </span>
      {open && (
        <div ref={menuRef} id={id} role="menu" className={`${styles.menu} ${styles[align]}`} onKeyDown={onMenuKeyDown}>
          {items.map((item, i) =>
            item.separator ? (
              <div key={i} role="separator" className={styles.separator} />
            ) : (
              <button
                key={i}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={`${styles.item} ${item.danger ? styles.danger : ""}`}
                onClick={() => {
                  item.onSelect?.();
                  close();
                }}
              >
                {item.icon && <span className={styles.icon} aria-hidden="true">{item.icon}</span>}
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </span>
  );
}

DropdownMenu.displayName = "DropdownMenu";
