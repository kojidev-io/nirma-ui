import React from "react";
import styles from "./Hover3DCard.module.css";

export interface Hover3DCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kemiringan maksimum dalam derajat */
  maxTilt?: number;
  /** Matikan efek miring */
  disabled?: boolean;
}

export const Hover3DCard = React.forwardRef<HTMLDivElement, Hover3DCardProps>(
  ({ maxTilt = 6, disabled = false, className, children, onPointerMove, onPointerLeave, ...props }, ref) => {
    const tilt = (el: HTMLElement, x: number, y: number) => {
      el.style.setProperty("--tilt-x", `${x}deg`);
      el.style.setProperty("--tilt-y", `${y}deg`);
    };

    return (
      <div
        ref={ref}
        className={[styles.scene, className].filter(Boolean).join(" ")}
        onPointerMove={(e) => {
          onPointerMove?.(e);
          // Sentuhan dipakai untuk menggulir, bukan memiringkan.
          if (disabled || e.pointerType === "touch") return;
          const box = e.currentTarget.getBoundingClientRect();
          if (!box.width || !box.height) return;
          const px = (e.clientX - box.left) / box.width - 0.5;
          const py = (e.clientY - box.top) / box.height - 0.5;
          tilt(e.currentTarget, -py * 2 * maxTilt, px * 2 * maxTilt);
        }}
        onPointerLeave={(e) => {
          onPointerLeave?.(e);
          tilt(e.currentTarget, 0, 0);
        }}
        {...props}
      >
        <div className={styles.card}>{children}</div>
      </div>
    );
  }
);
Hover3DCard.displayName = "Hover3DCard";
