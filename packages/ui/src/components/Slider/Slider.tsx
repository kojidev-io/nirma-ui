import React, { useId } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Slider.module.css";

export interface SliderProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "value" | "defaultValue" | "onChange"> {
  /** Nilai saat ini (terkontrol) */
  value?: number;
  /** Nilai awal (tidak terkontrol) */
  defaultValue?: number;
  /** Dipanggil dengan nilai angka baru saat slider digeser */
  onValueChange?: (value: number) => void;
  /** Nilai minimum */
  min?: number;
  /** Nilai maksimum */
  max?: number;
  /** Kelipatan langkah */
  step?: number;
  /** Label teks di atas slider */
  label?: string;
  /** Tampilkan nilai saat ini di samping label */
  showValue?: boolean;
  /** Ukuran slider */
  size?: "sm" | "md" | "lg";
}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  (
    { value: valueProp, defaultValue, onValueChange, min = 0, max = 100, step = 1, label, showValue = false, size = "md", disabled, className, id, ...props },
    ref
  ) => {
    const [value, setValue] = useControllable<number>(valueProp, defaultValue ?? min, onValueChange);
    const autoId = useId();
    const inputId = id ?? autoId;
    const percent = max === min ? 0 : ((value - min) / (max - min)) * 100;

    return (
      <div className={[styles.root, disabled && styles.disabled, className].filter(Boolean).join(" ")}>
        {(label || showValue) && (
          <div className={styles.header}>
            {label && <label htmlFor={inputId}>{label}</label>}
            {showValue && <span className={styles.value}>{value}</span>}
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          type="range"
          className={`${styles.input} ${styles[size]}`}
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          style={{ "--slider-percent": `${percent}%` } as React.CSSProperties}
          onChange={(e) => setValue(Number(e.target.value))}
          {...props}
        />
      </div>
    );
  }
);

Slider.displayName = "Slider";
