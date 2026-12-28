import React from "react";
import { useControllable } from "../../hooks/useControllable";
import { useMessages } from "../../i18n";
import styles from "./Diff.module.css";

export interface DiffProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
  /** Isi sisi kiri (sebelum) */
  before: React.ReactNode;
  /** Isi sisi kanan (sesudah); menentukan tinggi komponen */
  after: React.ReactNode;
  /** Posisi pembatas 0–100 (terkontrol) */
  position?: number;
  defaultPosition?: number;
  onPositionChange?: (position: number) => void;
  /** Nama slider untuk pembaca layar */
  label?: string;
}

export const Diff = React.forwardRef<HTMLDivElement, DiffProps>(
  ({ before, after, position, defaultPosition = 50, onPositionChange, label, className, ...props }, ref) => {
    const msg = useMessages();
    const [value, setValue] = useControllable(position, defaultPosition, onPositionChange);
    const at = Math.min(Math.max(value, 0), 100);

    return (
      <div ref={ref} className={[styles.diff, className].filter(Boolean).join(" ")} {...props}>
        <div className={styles.after}>{after}</div>
        <div className={styles.before} style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>{before}</div>
        <input
          type="range"
          min={0}
          max={100}
          value={at}
          aria-label={label ?? msg.comparisonSlider}
          className={styles.range}
          onChange={(e) => setValue(Number(e.target.value))}
        />
        <span className={styles.handle} style={{ left: `${at}%` }} aria-hidden="true" />
      </div>
    );
  }
);
Diff.displayName = "Diff";
