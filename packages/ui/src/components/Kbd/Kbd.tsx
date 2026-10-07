import React from "react";
import styles from "./Kbd.module.css";

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  /** Ukuran tombol keyboard */
  size?: "sm" | "md" | "lg";
}

export const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ children, size = "md", className, ...props }, ref) => {
    const classNames = [
      styles.kbd,
      styles[size],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <kbd ref={ref} className={classNames} {...props}>
        {children}
      </kbd>
    );
  }
);

Kbd.displayName = "Kbd";
