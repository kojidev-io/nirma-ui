import React from "react";
import styles from "./Input.module.css";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Label teks untuk input */
  label?: string;
  /** Teks pembantu di bawah input */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran input */
  size?: "sm" | "md" | "lg";
  /** Varian tampilan */
  variant?: "default" | "filled" | "flushed";
  /** Elemen ikon sisi kiri */
  leftIcon?: React.ReactNode;
  /** Elemen ikon sisi kanan */
  rightIcon?: React.ReactNode;
  /** Tampilkan tombol hapus cepat jika ada nilai */
  isClearable?: boolean;
  /** Handler saat tombol hapus diklik */
  onClear?: () => void;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      variant = "default",
      leftIcon,
      rightIcon,
      isClearable = false,
      onClear,
      disabled,
      required,
      className,
      value,
      ...props
    },
    ref
  ) => {
    const showClear = isClearable && Boolean(value) && !disabled;

    const inputClasses = [
      styles.input,
      styles[size],
      variant !== "default" ? styles[variant] : "",
      leftIcon ? styles.hasLeftIcon : "",
      rightIcon || showClear ? styles.hasRightIcon : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={`${styles.wrapper} ${error ? styles.hasError : ""}`}>
        {label && (
          <label className={styles.label}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}

        <div className={styles.inputGroup}>
          {leftIcon && <span className={styles.leftIconSlot}>{leftIcon}</span>}

          <input
            ref={ref}
            className={inputClasses}
            disabled={disabled}
            required={required}
            value={value}
            aria-invalid={Boolean(error)}
            {...props}
          />

          {(showClear || rightIcon) && (
            <span className={styles.rightIconSlot}>
              {showClear ? (
                <button
                  type="button"
                  className={styles.clearBtn}
                  onClick={onClear}
                  aria-label="Clear input"
                  tabIndex={-1}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              ) : (
                rightIcon
              )}
            </span>
          )}
        </div>

        {error ? (
          <span className={styles.errorText} role="alert">
            {error}
          </span>
        ) : helperText ? (
          <span className={styles.helperText}>{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
