import React, { useEffect, useId, useRef, useState } from "react";
import styles from "./Tooltip.module.css";

export interface TooltipProps {
  /** Isi tooltip */
  content: React.ReactNode;
  /** Sisi munculnya tooltip relatif terhadap elemen */
  placement?: "top" | "bottom" | "left" | "right";
  /** Jeda sebelum tooltip muncul (ms) */
  delay?: number;
  /** Nonaktifkan tooltip */
  disabled?: boolean;
  /** Elemen pemicu; sebaiknya elemen yang bisa difokus (button, link, dst.) */
  children: React.ReactElement;
  /** Class tambahan untuk elemen pembungkus */
  className?: string;
}

export function Tooltip({
  content,
  placement = "top",
  delay = 150,
  disabled = false,
  children,
  className,
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = useId();

  const show = () => {
    if (disabled) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  const trigger = React.isValidElement<{ "aria-describedby"?: string }>(children)
    ? React.cloneElement(children, { "aria-describedby": open ? id : children.props["aria-describedby"] })
    : children;

  return (
    <span
      className={[styles.wrapper, className].filter(Boolean).join(" ")}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      onKeyDown={(e) => {
        if (e.key === "Escape") hide();
      }}
    >
      {trigger}
      {open && !disabled && (
        <span id={id} role="tooltip" className={`${styles.tooltip} ${styles[placement]}`}>
          {content}
        </span>
      )}
    </span>
  );
}

Tooltip.displayName = "Tooltip";
