import React from "react";
import styles from "./Select.module.css";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  /** Label untuk elemen select */
  label?: string;
  /** Teks pembantu panduan */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran select */
  size?: "sm" | "md" | "lg";
  /** Placeholder teks saat belum ada opsi yang dipilih */
  placeholder?: string;
  /** Daftar opsi (opsional, dapat juga menggunakan children <option>) */
  options?: SelectOption[];
  /** Callback ringkas yang menerima nilai opsi terpilih (alternatif untuk onChange) */
  onValueChange?: (value: string) => void;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      placeholder,
      options,
      children,
      disabled,
      required,
      id,
      className,
      value,
      defaultValue,
      onChange,
      onValueChange,
      ...props
    },
    ref
  ) => {
    const autoId = React.useId();
    const fieldId = id ?? autoId;
    const messageId = `${fieldId}-message`;
    const selectClasses = [styles.select, styles[size], className]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={`${styles.wrapper} ${error ? styles.hasError : ""}`}>
        {label && (
          <label htmlFor={fieldId} className={styles.label}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}

        <div className={styles.selectGroup}>
          <select
            ref={ref}
            id={fieldId}
            aria-describedby={error || helperText ? messageId : undefined}
            className={selectClasses}
            disabled={disabled}
            required={required}
            aria-invalid={Boolean(error)}
            {...(value !== undefined
              ? { value }
              : { defaultValue: defaultValue ?? (placeholder ? "" : undefined) })}
            onChange={(e) => {
              onChange?.(e);
              onValueChange?.(e.target.value);
            }}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options
              ? options.map((opt) => (
                  <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                    {opt.label}
                  </option>
                ))
              : children}
          </select>

          <span className={styles.chevronSlot}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>

        {error ? (
          <span id={messageId} className={styles.errorText} role="alert">
            {error}
          </span>
        ) : helperText ? (
          <span id={messageId} className={styles.helperText}>{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Select.displayName = "Select";
export default Select;
