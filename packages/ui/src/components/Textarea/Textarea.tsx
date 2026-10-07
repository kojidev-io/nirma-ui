import React from "react";
import styles from "./Textarea.module.css";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Label teks */
  label?: string;
  /** Teks panduan */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran teks */
  size?: "sm" | "md" | "lg";
  /** Tampilkan penghitung karakter */
  showCount?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      showCount = false,
      maxLength,
      value,
      required,
      disabled,
      className,
      rows = 3,
      ...props
    },
    ref
  ) => {
    const currentLength = typeof value === "string" ? value.length : 0;
    const isAtLimit = maxLength ? currentLength >= maxLength : false;

    const textareaClasses = [styles.textarea, styles[size], className]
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

        <div className={styles.textareaContainer}>
          <textarea
            ref={ref}
            className={textareaClasses}
            rows={rows}
            maxLength={maxLength}
            value={value}
            disabled={disabled}
            required={required}
            aria-invalid={Boolean(error)}
            {...props}
          />
        </div>

        {(error || helperText || showCount) && (
          <div className={styles.footerRow}>
            {error ? (
              <span className={styles.errorText} role="alert">
                {error}
              </span>
            ) : helperText ? (
              <span className={styles.helperText}>{helperText}</span>
            ) : (
              <span />
            )}

            {showCount && (
              <span
                className={`${styles.charCount} ${isAtLimit ? styles.charCountMax : ""}`}
              >
                {currentLength}
                {maxLength ? ` / ${maxLength}` : " chars"}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
export default Textarea;
