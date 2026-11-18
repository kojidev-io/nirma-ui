import React, { useEffect, useRef, useState } from "react";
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
  /** Jika diisi, item membuka submenu (menu bertingkat). `onSelect` diabaikan */
  children?: DropdownMenuItem[];
}


/** Item menu milik `menu` ini saja (tanpa item di dalam submenu-nya) yang bisa difokus. */
export function menuItems(menu: HTMLElement | null): HTMLButtonElement[] {
  if (!menu) return [];
  return Array.from(menu.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')).filter(
    (el) => !el.disabled && el.closest('[role="menu"]') === menu
  );
}

export function handleMenuNavigation(e: React.KeyboardEvent, menu: HTMLElement | null) {
  const list = menuItems(menu);
  if (list.length === 0) return;
  const index = list.indexOf(document.activeElement as HTMLButtonElement);
  let next = -1;
  if (e.key === "ArrowDown") next = (index + 1) % list.length;
  else if (e.key === "ArrowUp") next = (index - 1 + list.length) % list.length;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = list.length - 1;
  if (next >= 0) {
    e.preventDefault();
    list[next]?.focus();
  }
}

export function MenuItems({ items, onDone }: { items: DropdownMenuItem[]; onDone: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [focusChild, setFocusChild] = useState(false);
  const triggers = useRef<Record<number, HTMLButtonElement | null>>({});

  return (
    <>
      {items.map((item, i) => {
        if (item.separator) return <div key={i} role="separator" className={styles.separator} />;
        const hasChildren = Boolean(item.children && item.children.length > 0);
        const isOpen = hasChildren && openIndex === i;
        const content = (
          <>
            {item.icon && <span className={styles.icon} aria-hidden="true">{item.icon}</span>}
            <span className={styles.itemLabel}>{item.label}</span>
            {hasChildren && (
              <svg className={styles.caret} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            )}
          </>
        );
        if (!hasChildren) {
          return (
            <button
              key={i}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              className={`${styles.item} ${item.danger ? styles.danger : ""}`}
              onMouseEnter={() => setOpenIndex(null)}
              onClick={() => {
                item.onSelect?.();
                onDone();
              }}
            >
              {content}
            </button>
          );
        }
        return (
          <div
            key={i}
            className={styles.subWrap}
            onMouseEnter={() => {
              if (item.disabled) return;
              setFocusChild(false);
              setOpenIndex(i);
            }}
          >
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              role="menuitem"
              aria-haspopup="menu"
              aria-expanded={isOpen}
              disabled={item.disabled}
              className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
              onClick={() => {
                setFocusChild(true);
                setOpenIndex(isOpen ? null : i);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  setFocusChild(true);
                  setOpenIndex(i);
                }
              }}
            >
              {content}
            </button>
            {isOpen && (
              <SubMenu
                items={item.children!}
                autoFocus={focusChild}
                onDone={onDone}
                onCloseSelf={(restore) => {
                  setOpenIndex(null);
                  if (restore) triggers.current[i]?.focus();
                }}
              />
            )}
          </div>
        );
      })}
    </>
  );
}

function SubMenu({
  items,
  autoFocus,
  onDone,
  onCloseSelf,
}: {
  items: DropdownMenuItem[];
  autoFocus: boolean;
  onDone: () => void;
  onCloseSelf: (restoreFocus: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (autoFocus) menuItems(ref.current)[0]?.focus();
  }, [autoFocus]);

  return (
    <div
      ref={ref}
      role="menu"
      className={`${styles.menu} ${styles.submenu}`}
      onKeyDown={(e) => {
        if (e.key === "Escape" || e.key === "ArrowLeft") {
          e.preventDefault();
          e.stopPropagation();
          onCloseSelf(true);
        } else if (e.key === "Tab") {
          // biarkan menu induk menutup semuanya
        } else {
          handleMenuNavigation(e, ref.current);
          if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) e.stopPropagation();
        }
      }}
    >
      <MenuItems items={items} onDone={onDone} />
    </div>
  );
}

