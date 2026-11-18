import React, { useEffect, useRef, useState } from "react";
import menuStyles from "../DropdownMenu/DropdownMenu.module.css";
import { MenuItems, handleMenuNavigation, menuItems, type DropdownMenuItem } from "../DropdownMenu/MenuItems";
import styles from "./Menubar.module.css";

export interface MenubarMenu {
  /** Teks pemicu menu di bar, mis. "Berkas" */
  label: React.ReactNode;
  /** Item menu; format sama dengan `DropdownMenu` (mendukung submenu) */
  items: DropdownMenuItem[];
  /** Nonaktifkan menu ini */
  disabled?: boolean;
}

export interface MenubarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Daftar menu di bar */
  menus: MenubarMenu[];
}

export const Menubar = React.forwardRef<HTMLDivElement, MenubarProps>(({ menus, className, ...props }, ref) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [focusIndex, setFocusIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const focusItemsOnOpen = useRef(false);

  const setRefs = (el: HTMLDivElement | null) => {
    rootRef.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
  };

  const enabled = menus.map((m, i) => (m.disabled ? -1 : i)).filter((i) => i >= 0);
  const step = (from: number, dir: 1 | -1) => {
    if (enabled.length === 0) return from;
    const pos = enabled.indexOf(from);
    return enabled[(pos + dir + enabled.length) % enabled.length];
  };

  const open = (i: number, focusFirst: boolean) => {
    focusItemsOnOpen.current = focusFirst;
    setFocusIndex(i);
    setOpenIndex(i);
  };

  const close = (restoreFocus: boolean) => {
    const was = openIndex;
    setOpenIndex(null);
    if (restoreFocus && was !== null) triggers.current[was]?.focus();
  };

  // Fokus ke item pertama saat dibuka lewat keyboard / klik.
  useEffect(() => {
    if (openIndex === null) return;
    if (focusItemsOnOpen.current) menuItems(panelRef.current)[0]?.focus();
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpenIndex(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openIndex]);

  const moveTo = (i: number) => {
    setFocusIndex(i);
    if (openIndex !== null) open(i, true);
    else triggers.current[i]?.focus();
  };

  return (
    <div ref={setRefs} role="menubar" className={[styles.bar, className].filter(Boolean).join(" ")} {...props}>
      {menus.map((menu, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className={styles.menu}>
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              role="menuitem"
              aria-haspopup="menu"
              aria-expanded={isOpen}
              disabled={menu.disabled}
              tabIndex={focusIndex === i ? 0 : -1}
              className={styles.trigger}
              onClick={() => (isOpen ? close(false) : open(i, false))}
              onMouseEnter={() => {
                if (openIndex !== null && openIndex !== i && !menu.disabled) open(i, false);
              }}
              onFocus={() => setFocusIndex(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  moveTo(step(i, 1));
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  moveTo(step(i, -1));
                } else if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  open(i, true);
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  open(i, true);
                  requestAnimationFrame(() => {
                    const list = menuItems(panelRef.current);
                    list[list.length - 1]?.focus();
                  });
                } else if (e.key === "Escape" && isOpen) {
                  e.preventDefault();
                  close(true);
                }
              }}
            >
              {menu.label}
            </button>
            {isOpen && (
              <div
                ref={panelRef}
                role="menu"
                className={`${menuStyles.menu} ${menuStyles.start}`}
                onKeyDown={(e) => {
                  const inNested = (e.target as HTMLElement).closest('[role="menu"]') !== panelRef.current;
                  if (e.key === "Escape") {
                    e.preventDefault();
                    close(true);
                  } else if (e.key === "Tab") {
                    setOpenIndex(null);
                  } else if (!inNested && e.key === "ArrowRight") {
                    e.preventDefault();
                    moveTo(step(i, 1));
                  } else if (!inNested && e.key === "ArrowLeft") {
                    e.preventDefault();
                    moveTo(step(i, -1));
                  } else {
                    handleMenuNavigation(e, panelRef.current);
                  }
                }}
              >
                <MenuItems items={menu.items} onDone={() => close(true)} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
});

Menubar.displayName = "Menubar";
