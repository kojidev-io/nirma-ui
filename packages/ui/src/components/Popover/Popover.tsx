import React, { useEffect, useId, useRef } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Popover.module.css";

export interface PopoverProps {
  /** Isi popover */
  content: React.ReactNode;
  /** Elemen pemicu; klik untuk membuka / menutup */
  children: React.ReactElement;
  /** Status buka (terkontrol) */
  open?: boolean;
  /** Status buka awal (tidak terkontrol) */
  defaultOpen?: boolean;
  /** Dipanggil saat status buka berubah */
  onOpenChange?: (open: boolean) => void;
  /** Posisi popover relatif terhadap pemicu */
  placement?: "bottom-start" | "bottom" | "bottom-end" | "top-start" | "top" | "top-end";
  /** Class tambahan untuk elemen pembungkus */
  className?: string;
  /** Class tambahan untuk panel popover */
  contentClassName?: string;
}

export function Popover({
  content,
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placement = "bottom-start",
  className,
  contentClassName,
}: PopoverProps) {
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, onOpenChange);
  const rootRef = useRef<HTMLSpanElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector<HTMLElement>("[data-popover-trigger] > *")?.focus();
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, setOpen]);

  const trigger = React.isValidElement<Record<string, unknown>>(children)
    ? React.cloneElement(children, { "aria-haspopup": "dialog", "aria-expanded": open, "aria-controls": open ? id : undefined })
    : children;

  return (
    <span ref={rootRef} className={[styles.wrapper, className].filter(Boolean).join(" ")}>
      <span data-popover-trigger="" className={styles.trigger} onClick={() => setOpen(!open)}>
        {trigger}
      </span>
      {open && (
        <div id={id} role="dialog" className={[styles.panel, styles[placement], contentClassName].filter(Boolean).join(" ")}>
          {content}
        </div>
      )}
    </span>
  );
}

Popover.displayName = "Popover";
