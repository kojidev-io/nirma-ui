import React, { useEffect, useId, useRef, useState } from "react";
import styles from "./DropdownMenu.module.css";
import { MenuItems, handleMenuNavigation, menuItems, type DropdownMenuItem } from "./MenuItems";

export type { DropdownMenuItem } from "./MenuItems";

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

  const enabledItems = () => menuItems(menuRef.current);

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
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      setOpen(false);
    } else {
      handleMenuNavigation(e, menuRef.current);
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
          <MenuItems items={items} onDone={() => close()} />
        </div>
      )}
    </span>
  );
}

DropdownMenu.displayName = "DropdownMenu";
