import React from "react";
import styles from "./Aura.module.css";

export interface AuraProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `orbit`: garis cahaya berputar, `pulse`: cincin berdenyut, `static`: cincin diam */
  variant?: "orbit" | "pulse" | "static";
  /** Warna cincin, mengikuti token tema */
  tone?: "primary" | "success" | "warning" | "danger";
  /** Lama satu putaran atau denyut, dalam detik */
  duration?: number;
}

export const Aura = React.forwardRef<HTMLDivElement, AuraProps>(
  ({ variant = "orbit", tone = "primary", duration = 4, className, style, ...props }, ref) => (
    <div
      ref={ref}
      className={[styles.aura, styles[variant], styles[tone], className].filter(Boolean).join(" ")}
      style={{ "--aura-duration": `${duration}s`, ...style } as React.CSSProperties}
      {...props}
    />
  )
);
Aura.displayName = "Aura";
