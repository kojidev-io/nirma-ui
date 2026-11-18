import React from "react";
import styles from "./Input.module.css";
import { useMessages } from "../../i18n";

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
  /** Callback ringkas yang menerima string nilai baru (alternatif untuk onChange) */
  onValueChange?: (value: string) => void;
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
    const msg = useMessages();
    const autoId = React.useId();
    const fieldId = id ?? autoId;
    const messageId = `${fieldId}-message`;
    const isControlled = value !== undefined;
    const [innerValue, setInnerValue] = React.useState(String(defaultValue ?? ""));
    const innerRef = React.useRef<HTMLInputElement | null>(null);
    const setRefs = (node: HTMLInputElement | null) => {
      innerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
    };
    const currentValue = isControlled ? value : innerValue;
    const showClear = isClearable && Boolean(currentValue) && !disabled;

    const handleClear = () => {
      if (!isControlled && innerRef.current) {
        // Kosongkan input uncontrolled dan picu onChange lewat event native
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
        setter?.call(innerRef.current, "");
        innerRef.current.dispatchEvent(new Event("input", { bubbles: true }));
        innerRef.current.focus();
      }
      onClear?.();
      if (isControlled) onValueChange?.("");
    };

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
          <label htmlFor={fieldId} className={styles.label}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}

        <div className={styles.inputGroup}>
          {leftIcon && <span className={styles.leftIconSlot}>{leftIcon}</span>}

          <input
            ref={setRefs}
            id={fieldId}
            aria-describedby={error || helperText ? messageId : undefined}
            className={inputClasses}
            disabled={disabled}
            required={required}
            {...(isControlled ? { value } : { defaultValue })}
            onChange={(e) => {
              if (!isControlled) setInnerValue(e.target.value);
              onChange?.(e);
              onValueChange?.(e.target.value);
            }}
            aria-invalid={Boolean(error)}
            {...props}
          />

          {(showClear || rightIcon) && (
            <span className={styles.rightIconSlot}>
              {showClear ? (
                <button
                  type="button"
                  className={styles.clearBtn}
                  onClick={handleClear}
                  aria-label={msg.clearInput}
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

Input.displayName = "Input";
export default Input;
