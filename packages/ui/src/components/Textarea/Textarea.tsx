import React from "react";
import styles from "./Textarea.module.css";
import { useMessages } from "../../i18n";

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
  /** Tinggi menyesuaikan isi secara otomatis (resize handle dinonaktifkan) */
  autoResize?: boolean;
  /** Callback ringkas yang menerima string nilai baru (alternatif untuk onChange) */
  onValueChange?: (value: string) => void;
  /** Perilaku resize handle */
  resize?: "none" | "vertical" | "horizontal" | "both";
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      showCount = false,
      resize = "vertical",
      autoResize = false,
      onChange,
      onValueChange,
      style,
      maxLength,
      value,
      defaultValue,
      required,
      disabled,
      id,
      className,
      rows = 3,
      ...props
    },
    ref
  ) => {
    const autoId = React.useId();
    const fieldId = id ?? autoId;
    const messageId = `${fieldId}-message`;
    const innerRef = React.useRef<HTMLTextAreaElement | null>(null);
    const setRefs = (node: HTMLTextAreaElement | null) => {
      innerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = node;
    };
    const fit = () => {
      const el = innerRef.current;
      if (autoResize && el) {
        el.style.height = "auto";
        el.style.height = `${el.scrollHeight}px`;
      }
    };
    React.useLayoutEffect(fit, [value, autoResize]);
    React.useEffect(fit, []);

    const msg = useMessages();
    const [innerLength, setInnerLength] = React.useState(String(defaultValue ?? "").length);
    const currentLength = typeof value === "string" ? value.length : innerLength;
    const isAtLimit = maxLength ? currentLength >= maxLength : false;

    const textareaClasses = [styles.textarea, styles[size], className]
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

        <div className={styles.textareaContainer}>
          <textarea
            ref={setRefs}
            id={fieldId}
            aria-describedby={error || helperText ? messageId : undefined}
            className={textareaClasses}
            rows={rows}
            style={{ resize: autoResize ? "none" : resize, overflow: autoResize ? "hidden" : undefined, ...style }}
            onChange={(e) => {
              fit();
              if (value === undefined) setInnerLength(e.target.value.length);
              onChange?.(e);
              onValueChange?.(e.target.value);
            }}
            maxLength={maxLength}
            {...(value !== undefined ? { value } : { defaultValue })}
            disabled={disabled}
            required={required}
            aria-invalid={Boolean(error)}
            {...props}
          />
        </div>

        {(error || helperText || showCount) && (
          <div className={styles.footerRow}>
            {error ? (
              <span id={messageId} className={styles.errorText} role="alert">
                {error}
              </span>
            ) : helperText ? (
              <span id={messageId} className={styles.helperText}>{helperText}</span>
            ) : (
              <span />
            )}

            {showCount && (
              <span
                className={`${styles.charCount} ${isAtLimit ? styles.charCountMax : ""}`}
              >
                {currentLength}
                {maxLength ? ` / ${maxLength}` : ` ${msg.chars}`}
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
