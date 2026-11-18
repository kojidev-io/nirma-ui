import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import menuStyles from "../DropdownMenu/DropdownMenu.module.css";
import { MenuItems, handleMenuNavigation, menuItems, type DropdownMenuItem } from "../DropdownMenu/MenuItems";
import styles from "./ContextMenu.module.css";

export interface ContextMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onContextMenu"> {
  /** Area yang merespons klik kanan (atau Shift+F10 / tombol Menu pada keyboard) */
  children: React.ReactNode;
  /** Daftar item menu; format sama dengan `DropdownMenu` (mendukung submenu) */
  items: DropdownMenuItem[];
  /** Nonaktifkan menu klik kanan; menu bawaan browser tampil kembali */
  disabled?: boolean;
  /** Dipanggil saat menu dibuka atau ditutup */
  onOpenChange?: (open: boolean) => void;
}

export const ContextMenu = React.forwardRef<HTMLDivElement, ContextMenuProps>(
  ({ children, items, disabled = false, onOpenChange, className, onKeyDown, ...props }, ref) => {
    const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const areaRef = useRef<HTMLDivElement | null>(null);
    const open = pos !== null;

    const setRefs = (el: HTMLDivElement | null) => {
      areaRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
    };

    const close = useCallback(
      (restoreFocus = false) => {
        setPos(null);
        if (restoreFocus) areaRef.current?.focus();
      },
      []
    );

    const onOpenChangeRef = useRef(onOpenChange);
    onOpenChangeRef.current = onOpenChange;
    useEffect(() => {
      onOpenChangeRef.current?.(open);
    }, [open]);

    // Jaga menu tetap di dalam viewport, lalu fokus ke item pertama.
    useLayoutEffect(() => {
      if (!pos || !menuRef.current) return;
      const el = menuRef.current;
      const { width, height } = el.getBoundingClientRect();
      const x = Math.max(4, Math.min(pos.x, window.innerWidth - width - 4));
      const y = Math.max(4, Math.min(pos.y, window.innerHeight - height - 4));
      el.style.transform = `translate(${x}px, ${y}px)`;
      menuItems(el)[0]?.focus();
    }, [pos]);

    useEffect(() => {
      if (!open) return;
      const onDown = (e: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(e.target as Node)) close();
      };
      const onDismiss = () => close();
      document.addEventListener("mousedown", onDown);
      window.addEventListener("resize", onDismiss);
      window.addEventListener("blur", onDismiss);
      window.addEventListener("scroll", onDismiss, true);
      return () => {
        document.removeEventListener("mousedown", onDown);
        window.removeEventListener("resize", onDismiss);
        window.removeEventListener("blur", onDismiss);
        window.removeEventListener("scroll", onDismiss, true);
      };
    }, [open, close]);

    return (
      <div
        ref={setRefs}
        className={[styles.area, className].filter(Boolean).join(" ")}
        onContextMenu={(e) => {
          if (disabled) return;
          e.preventDefault();
          setPos({ x: e.clientX, y: e.clientY });
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (disabled || e.defaultPrevented) return;
          if (e.key === "ContextMenu" || (e.key === "F10" && e.shiftKey)) {
            e.preventDefault();
            const rect = e.currentTarget.getBoundingClientRect();
            setPos({ x: rect.left + 16, y: rect.top + 16 });
          }
        }}
        {...props}
      >
        {children}
        {open &&
          typeof document !== "undefined" &&
          createPortal(
            <div
              ref={menuRef}
              role="menu"
              className={`${menuStyles.menu} ${styles.floating}`}
              onContextMenu={(e) => e.preventDefault()}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  close(true);
                } else if (e.key === "Tab") {
                  close();
                } else {
                  handleMenuNavigation(e, menuRef.current);
                }
              }}
            >
              <MenuItems items={items} onDone={() => close(true)} />
            </div>,
            document.body
          )}
      </div>
    );
  }
);

ContextMenu.displayName = "ContextMenu";
